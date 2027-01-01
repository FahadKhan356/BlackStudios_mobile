import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ALL_MOBILE_SERVICES,
  INITIAL_MOBILE_APPOINTMENTS,
  INITIAL_NOTIFICATIONS,
  LOOKBOOK_ITEMS,
  LOUNGE_MENU,
  LOYALTY_REWARDS,
  MOBILE_BARBERS,
  STUDIO_HOURS,
} from '../data/mobileData';
import { fetchStudioCatalog } from '../services/catalogService';
import {
  buildUpcomingDays,
  cancelAppointmentTransaction,
  createAtomicBooking,
  markAppointmentCalendarSynced,
  rescheduleAppointmentTransaction,
  subscribeLockedSlots,
  subscribeUserAppointments,
} from '../services/bookingService';
import {
  subscribeUserProfile,
  updatePatronFormulaDoc,
  updatePatronProfileDoc,
  updatePatronSavedLooksDoc,
} from '../services/userService';
import {
  markAllUserNotificationsReadDocs,
  markUserNotificationReadDoc,
  subscribeUserLoyaltyLedger,
  subscribeUserNotifications,
  subscribeUserRedeemedRewards,
} from '../services/engagementService';
import {
  ensurePatronProfile,
  loginAsVipGuest,
  loginPatronWithEmail,
  logoutPatron,
  mapAuthError,
  registerPatronWithEmail,
  sendPatronPasswordReset,
  subscribeToAuthState,
} from '../services/authService';

const MobileContext = createContext(null);

export function MobileProvider({ children }) {
  // End-to-end app stage: 'onboarding' | 'auth' | 'main'
  const [appStage, setAppStage] = useState('onboarding');
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Primary bottom tabs: 'home' | 'services' | 'book-appointment' | 'appointments' | 'profile'
  const [activeTab, setActiveTabState] = useState('home');

  // Pushed detail screen stack: [{ name: string, params?: object }]
  const [screenStack, setScreenStack] = useState([]);

  // Live Firestore catalog state (initialized with fast local fallback until Firestore resolves)
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogSource, setCatalogSource] = useState('fallback');
  const [studioInfo, setStudioInfo] = useState({
    id: 'flagship-babcock',
    name: 'BlackLine Studios Flagship',
    address: '1214 Babcock Rd, Studio 4B',
    city: 'San Antonio',
    state: 'TX',
    zip: '78201',
    phone: '(210) 555-0198',
    weeklyHours: STUDIO_HOURS,
    loungeMenu: LOUNGE_MENU,
  });
  const [services, setServices] = useState(ALL_MOBILE_SERVICES);
  const [barbers, setBarbers] = useState(MOBILE_BARBERS);
  const [lookbookItems, setLookbookItems] = useState(LOOKBOOK_ITEMS);
  const [loyaltyRewards, setLoyaltyRewards] = useState(LOYALTY_REWARDS);

  // Booking wizard state
  const [upcomingDays] = useState(() => buildUpcomingDays(7));
  const [selectedServiceIds, setSelectedServiceIds] = useState(['h3', 'b1']);
  const [selectedBarberId, setSelectedBarberId] = useState('mateo');
  const [selectedDateObj, setSelectedDateObj] = useState(() => {
    const days = buildUpcomingDays(7);
    return days.find((d) => !d.closed) || days[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('02:00 PM');
  const [bookedSlotsSet, setBookedSlotsSet] = useState(() => new Set());
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [barberNotes, setBarberNotes] = useState(
    'High skin fade, keep length on top'
  );
  const [appointments, setAppointments] = useState(INITIAL_MOBILE_APPOINTMENTS);
  const [lastBooking, setLastBooking] = useState(null);

  // User profile & formula state
  const [userProfile, setUserProfile] = useState({
    name: 'Marcus Johnson',
    firstName: 'Marcus',
    phone: '(210) 555-8291',
    email: 'marcus.j@blacklinevip.com',
    memberSince: '2023',
    tier: 'TIER I • FOUNDING VIP',
    visitsCount: 14,
    attendanceScore: 98,
    beveragePref: 'Single-Malt / Espresso',
    smsAlerts: true,
    calendarSync: true,
  });

  const [barberFormula, setBarberFormula] = useState({
    fadeType: 'Low Drop Skin Fade',
    guardSize: '#1.5 Blend',
    topStyle: 'Textured Scissor Crop',
    neckline: 'Natural Tapered',
    beardStyle: 'Straight-Razor Cheek Sculpt',
    towelFinish: 'Warm Eucalyptus Steam',
    notes:
      '#1.5 low drop skin fade on sides, textured scissor crop on top with natural crown weight. Straight-razor cheekbone beard sculpt & warm eucalyptus towel finish.',
  });

  // Lookbook saved looks
  const [savedLookIds, setSavedLookIds] = useState(['cut-1', 'cut-3']);

  // Notifications
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Loyalty rewards & ledger
  const [loyaltyPoints, setLoyaltyPoints] = useState(840);
  const [redeemedRewardIds, setRedeemedRewardIds] = useState([]);
  const [loyaltyLedger, setLoyaltyLedger] = useState([]);

  // Global UI overlays
  const [toast, setToast] = useState(null);
  const [qrPassModalOpen, setQrPassModalOpen] = useState(false);

  const applyFirestoreProfile = (profileDoc) => {
    if (!profileDoc) return;
    setUserProfile((prev) => ({
      ...prev,
      name: profileDoc.name || prev.name,
      firstName:
        profileDoc.firstName ||
        (profileDoc.name ? profileDoc.name.split(' ')[0] : prev.firstName),
      phone: profileDoc.phone ?? prev.phone,
      email: profileDoc.email ?? prev.email,
      memberSince: profileDoc.memberSince || prev.memberSince,
      memberCode: profileDoc.memberCode || '#BLS-8492',
      referralCode: profileDoc.referralCode || 'MARCUS-VIP25',
      tier: profileDoc.tier || prev.tier,
      visitsCount:
        typeof profileDoc.visitsCount === 'number'
          ? profileDoc.visitsCount
          : prev.visitsCount,
      attendanceScore:
        typeof profileDoc.attendanceScore === 'number'
          ? profileDoc.attendanceScore
          : prev.attendanceScore,
      smsAlerts: profileDoc.preferences?.smsAlerts ?? prev.smsAlerts,
      calendarSync: profileDoc.preferences?.calendarSync ?? prev.calendarSync,
      beveragePref:
        profileDoc.preferences?.beveragePref || prev.beveragePref,
    }));
    if (typeof profileDoc.loyaltyPoints === 'number') {
      setLoyaltyPoints(profileDoc.loyaltyPoints);
    }
    if (Array.isArray(profileDoc.savedLookIds)) {
      setSavedLookIds(profileDoc.savedLookIds);
    }
    if (profileDoc.barberFormula) {
      setBarberFormula((prev) => ({
        ...prev,
        ...profileDoc.barberFormula,
      }));
      if (profileDoc.barberFormula.notes) {
        setBarberNotes(profileDoc.barberFormula.notes);
      }
    }
  };

  const refreshCatalog = async () => {
    setCatalogLoading(true);
    try {
      const live = await fetchStudioCatalog();
      if (live.studio) {
        setStudioInfo((prev) => ({
          ...prev,
          ...live.studio,
          weeklyHours: Array.isArray(live.studio.weeklyHours)
            ? live.studio.weeklyHours.map((h) => ({
                day: h.day,
                hours: h.label || h.hours,
                isToday:
                  h.day ===
                  new Date().toLocaleDateString('en-US', { weekday: 'long' }),
              }))
            : prev.weeklyHours,
          loungeMenu: Array.isArray(live.studio.loungeMenu)
            ? live.studio.loungeMenu
            : prev.loungeMenu,
        }));
      }
      if (live.services.length > 0) setServices(live.services);
      if (live.barbers.length > 0) setBarbers(live.barbers);
      if (live.lookbook.length > 0) setLookbookItems(live.lookbook);
      if (live.loyaltyRewards.length > 0) setLoyaltyRewards(live.loyaltyRewards);
      setCatalogSource('firestore');
    } catch (err) {
      // Keep local fallback seamlessly if offline or indexes still building
    } finally {
      setCatalogLoading(false);
    }
  };

  useEffect(() => {
    refreshCatalog();
  }, []);

  // Subscribe to live users/{uid} profile document when signed in
  useEffect(() => {
    if (!authUser) return () => {};
    const unsub = subscribeUserProfile(
      authUser.uid,
      (profileDoc) => applyFirestoreProfile(profileDoc),
      () => {}
    );
    return () => unsub();
  }, [authUser]);

  // Subscribe to real-time patron appointments when signed in
  useEffect(() => {
    if (!authUser) {
      setAppointments(INITIAL_MOBILE_APPOINTMENTS);
      return () => {};
    }
    const unsub = subscribeUserAppointments(
      authUser.uid,
      (liveGroups) => {
        setAppointments(liveGroups);
      },
      () => {}
    );
    return () => unsub();
  }, [authUser]);

  // Subscribe to live notifications, redeemedRewards, and loyaltyLedger when signed in
  useEffect(() => {
    if (!authUser) {
      setNotifications(INITIAL_NOTIFICATIONS);
      setRedeemedRewardIds([]);
      setLoyaltyLedger([]);
      return () => {};
    }

    const unsubNotifs = subscribeUserNotifications(
      authUser.uid,
      (liveNotifs) => {
        if (liveNotifs.length > 0) {
          setNotifications(liveNotifs);
        }
      },
      () => {}
    );

    const unsubRedeemed = subscribeUserRedeemedRewards(
      authUser.uid,
      (items) => {
        setRedeemedRewardIds(items.map((r) => r.rewardId || r.id));
      },
      () => {}
    );

    const unsubLedger = subscribeUserLoyaltyLedger(
      authUser.uid,
      (entries) => setLoyaltyLedger(entries),
      () => {}
    );

    return () => {
      unsubNotifs();
      unsubRedeemed();
      unsubLedger();
    };
  }, [authUser]);

  // Subscribe to live slotLocks for selected barber + date when signed in
  useEffect(() => {
    if (!authUser || !selectedBarberId || !selectedDateObj?.dateKey) {
      setBookedSlotsSet(new Set());
      return () => {};
    }
    const unsub = subscribeLockedSlots(
      selectedBarberId,
      selectedDateObj.dateKey,
      (lockedSet) => setBookedSlotsSet(lockedSet),
      () => setBookedSlotsSet(new Set())
    );
    return () => unsub();
  }, [authUser, selectedBarberId, selectedDateObj?.dateKey]);

  // Subscribe to Firebase Auth state on app boot
  useEffect(() => {
    const unsubscribe = subscribeToAuthState(async (fbUser) => {
      setAuthUser(fbUser || null);
      if (fbUser) {
        try {
          const profileDoc = await ensurePatronProfile(fbUser);
          applyFirestoreProfile(profileDoc);
        } catch (err) {
          // Keep graceful local defaults if offline
        }
        setAppStage('main');
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signUpWithEmail = async ({ name, email, password, phone }) => {
    try {
      const { profile } = await registerPatronWithEmail({
        name,
        email,
        password,
        phone,
      });
      applyFirestoreProfile(profile);
      setAppStage('main');
      showToast(`Welcome to BlackLine, ${profile.firstName}`, 'verified');
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  };

  const signInWithEmail = async ({ email, password }) => {
    try {
      const { profile } = await loginPatronWithEmail({ email, password });
      applyFirestoreProfile(profile);
      setAppStage('main');
      showToast(`Welcome back, ${profile.firstName}`, 'verified');
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  };

  const signInAsVipGuest = async () => {
    try {
      const { profile } = await loginAsVipGuest();
      applyFirestoreProfile(profile);
      setAppStage('main');
      showToast('Signed in as VIP Guest', 'verified');
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  };

  const requestPasswordReset = async (email) => {
    try {
      await sendPatronPasswordReset(email);
      showToast('Password reset link sent to your email', 'mail');
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  };

  const signOutUser = async () => {
    try {
      await logoutPatron();
    } catch (err) {
      // Ignore offline signout error
    }
    setAuthUser(null);
    setScreenStack([]);
    setAppStage('auth');
    showToast('Signed out of BlackLine Studios', 'logout');
  };

  const showToast = (message, icon = 'check-circle') => {
    setToast({ message, icon });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  };

  // Navigation helpers
  const setActiveTab = (tab) => {
    setScreenStack([]);
    setActiveTabState(tab);
  };

  const navigateTo = (name, params = {}) => {
    setScreenStack((prev) => [...prev, { name, params }]);
  };

  const goBack = () => {
    setScreenStack((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
  };

  const currentPushedScreen =
    screenStack.length > 0 ? screenStack[screenStack.length - 1] : null;

  // Services & booking helpers
  const toggleService = (serviceId) => {
    const svc = services.find((s) => s.id === serviceId);
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(serviceId);
      if (exists) {
        showToast(`Removed: ${svc ? svc.name : 'Service'}`);
        return prev.filter((id) => id !== serviceId);
      }
      showToast(`Added: ${svc ? svc.name : 'Service'}`);
      return [...prev, serviceId];
    });
  };

  const quickBookService = (serviceId) => {
    if (!selectedServiceIds.includes(serviceId)) {
      setSelectedServiceIds([serviceId]);
    }
    setActiveTab('book-appointment');
    const svc = services.find((s) => s.id === serviceId);
    if (svc) showToast(`Selected ${svc.name} for booking`);
  };

  const quickBookBarber = (barberId, customTime, customServiceId) => {
    setSelectedBarberId(barberId);
    if (customTime) setSelectedTimeSlot(customTime);
    if (customServiceId) setSelectedServiceIds([customServiceId]);
    setActiveTab('book-appointment');
    const barb = barbers.find((b) => b.id === barberId);
    if (barb) showToast(`Booking with ${barb.name}`);
  };

  const selectedServicesList = services.filter((s) =>
    selectedServiceIds.includes(s.id)
  );

  const effectiveServices =
    selectedServicesList.length > 0
      ? selectedServicesList
      : [services[2] || services[0], services[5] || services[1]].filter(Boolean);

  const totalPrice = effectiveServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = effectiveServices.reduce((sum, s) => sum + s.duration, 0);
  const currentBarber =
    barbers.find((b) => b.id === selectedBarberId) || barbers[0];

  const confirmBooking = async () => {
    if (bookingSubmitting) return;
    setBookingSubmitting(true);
    try {
      let activeUser = authUser;
      if (!activeUser) {
        const guest = await loginAsVipGuest();
        activeUser = guest.user;
        applyFirestoreProfile(guest.profile);
      }

      const createdBooking = await createAtomicBooking({
        userId: activeUser.uid,
        patronName: userProfile.name,
        patronPhone: userProfile.phone,
        barber: currentBarber,
        services: effectiveServices,
        dateKey: selectedDateObj.dateKey,
        dateFullLabel: selectedDateObj.fullLabel,
        timeSlotLabel: selectedTimeSlot,
        barberNotes,
      });

      setAppointments((prev) => ({
        ...prev,
        upcoming: [createdBooking, ...prev.upcoming],
      }));
      setLastBooking(createdBooking);
      showToast(`Confirmed: ${createdBooking.refCode}`, 'verified');
      setScreenStack([
        { name: 'booking-success', params: { booking: createdBooking } },
      ]);
      return true;
    } catch (err) {
      showToast(
        err?.message || 'Unable to lock slot right now. Please try another time.',
        'error-outline'
      );
      return false;
    } finally {
      setBookingSubmitting(false);
    }
  };

  const cancelUpcomingAppointment = async (apptId) => {
    const target = appointments.upcoming.find((a) => a.id === apptId);
    if (!target) return;

    if (authUser && target.slotLockId) {
      try {
        await cancelAppointmentTransaction({
          appointmentId: target.id,
          slotLockId: target.slotLockId,
        });
        showToast('Appointment cancelled & chair slot released', 'event-busy');
        return;
      } catch (err) {
        showToast(err?.message || 'Could not cancel appointment', 'error-outline');
        return;
      }
    }

    const newCancelled = {
      id: `can-${Date.now()}`,
      dateText: 'Cancelled Just Now',
      status: 'Cancelled',
      serviceTitle: target.serviceTitle,
      barberName: target.barberName,
      feeNote: 'Fee Waived',
      policyNote:
        'Canceled more than 2 hours in advance in compliance with studio terms.',
    };
    setAppointments((prev) => ({
      ...prev,
      upcoming: prev.upcoming.filter((a) => a.id !== apptId),
      cancelled: [newCancelled, ...prev.cancelled],
    }));
    showToast('Appointment cancelled with full refund guarantee', 'event-busy');
  };

  const rescheduleUpcomingAppointment = async (
    apptId,
    newDateTimeText,
    newDateKey,
    newTimeSlotLabel
  ) => {
    const target = appointments.upcoming.find((a) => a.id === apptId);
    if (authUser && target && newDateKey && newTimeSlotLabel) {
      try {
        await rescheduleAppointmentTransaction({
          appointment: target,
          newDateKey,
          newTimeSlotLabel,
          userId: authUser.uid,
        });
        showToast(`Rescheduled to ${newDateTimeText}`, 'event-available');
        return;
      } catch (err) {
        showToast(
          err?.message || 'Unable to reschedule to that slot',
          'error-outline'
        );
        return;
      }
    }
    setAppointments((prev) => ({
      ...prev,
      upcoming: prev.upcoming.map((a) =>
        a.id === apptId ? { ...a, dateTimeText: newDateTimeText } : a
      ),
    }));
    showToast(`Rescheduled to ${newDateTimeText}`);
  };

  const syncAppointmentCalendar = async (apptId) => {
    if (authUser && apptId && !String(apptId).startsWith('up-')) {
      try {
        await markAppointmentCalendarSynced(apptId);
      } catch (err) {
        // Non-blocking fallback
      }
    }
    showToast('Event synchronized to device calendar', 'event-available');
  };

  // Lookbook helpers (persisted to Firestore users/{uid}.savedLookIds)
  const toggleSaveLook = async (lookId) => {
    const exists = savedLookIds.includes(lookId);
    const nextIds = exists
      ? savedLookIds.filter((id) => id !== lookId)
      : [...savedLookIds, lookId];

    setSavedLookIds(nextIds);
    showToast(
      exists ? 'Removed from saved looks' : 'Saved to your lookbook',
      exists ? 'bookmark-border' : 'bookmark'
    );

    if (authUser) {
      try {
        await updatePatronSavedLooksDoc(authUser.uid, nextIds);
      } catch (err) {
        // Optimistic state stays responsive if offline
      }
    }
  };

  // Notifications helpers (persisted read: true to Firestore)
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = async (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    if (authUser && id && !String(id).startsWith('n')) {
      try {
        await markUserNotificationReadDoc(authUser.uid, id);
      } catch (err) {
        // Non-blocking fallback
      }
    }
  };

  const markAllNotificationsRead = async () => {
    const unreadLiveIds = notifications
      .filter((n) => !n.read && !String(n.id).startsWith('n'))
      .map((n) => n.id);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    if (authUser && unreadLiveIds.length > 0) {
      try {
        await markAllUserNotificationsReadDocs(authUser.uid, unreadLiveIds);
      } catch (err) {
        // Non-blocking fallback
      }
    }
    showToast('All studio notifications marked read');
  };

  // Loyalty helpers
  const redeemReward = (reward) => {
    if (redeemedRewardIds.includes(reward.id)) {
      showToast('Perk already unlocked in your VIP pass');
      return;
    }
    if (loyaltyPoints < reward.points) {
      showToast(`Need ${reward.points - loyaltyPoints} more pts to unlock`, 'lock');
      return;
    }
    setLoyaltyPoints((pts) => pts - reward.points);
    setRedeemedRewardIds((prev) => [...prev, reward.id]);
    showToast(`Unlocked: ${reward.title}`, 'stars');
  };

  // Profile & formula helpers (persisted to Firestore users/{uid})
  const updateUserProfile = async (patch) => {
    const optimistic = { ...userProfile, ...patch };
    if (patch.name) {
      optimistic.firstName =
        patch.name.trim().split(' ')[0] || userProfile.firstName;
    }
    setUserProfile(optimistic);

    if (authUser) {
      try {
        await updatePatronProfileDoc(authUser.uid, userProfile, patch);
      } catch (err) {
        showToast(
          err?.message || 'Could not sync profile update to cloud',
          'error-outline'
        );
      }
    }
  };

  const updateBarberFormula = async (patch) => {
    setBarberFormula((prev) => ({ ...prev, ...patch }));
    if (patch.notes !== undefined) setBarberNotes(patch.notes);

    if (authUser) {
      try {
        await updatePatronFormulaDoc(authUser.uid, barberFormula, patch);
      } catch (err) {
        showToast(
          err?.message || 'Could not sync barber formula to cloud',
          'error-outline'
        );
      }
    }
  };

  return (
    <MobileContext.Provider
      value={{
        appStage,
        setAppStage,
        authUser,
        authLoading,
        signUpWithEmail,
        signInWithEmail,
        signInAsVipGuest,
        requestPasswordReset,
        signOutUser,
        catalogLoading,
        catalogSource,
        refreshCatalog,
        studioInfo,
        services,
        barbers,
        lookbookItems,
        loyaltyRewards,
        activeTab,
        setActiveTab,
        screenStack,
        currentPushedScreen,
        navigateTo,
        goBack,
        selectedServiceIds,
        setSelectedServiceIds,
        toggleService,
        quickBookService,
        quickBookBarber,
        selectedBarberId,
        setSelectedBarberId,
        currentBarber,
        effectiveServices,
        totalPrice,
        totalDuration,
        selectedDateObj,
        setSelectedDateObj,
        upcomingDays,
        selectedTimeSlot,
        setSelectedTimeSlot,
        bookedSlotsSet,
        bookingSubmitting,
        barberNotes,
        setBarberNotes,
        appointments,
        lastBooking,
        confirmBooking,
        cancelUpcomingAppointment,
        rescheduleUpcomingAppointment,
        syncAppointmentCalendar,
        userProfile,
        updateUserProfile,
        barberFormula,
        updateBarberFormula,
        savedLookIds,
        toggleSaveLook,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        loyaltyPoints,
        loyaltyLedger,
        redeemedRewardIds,
        redeemReward,
        toast,
        showToast,
        qrPassModalOpen,
        setQrPassModalOpen,
      }}
    >
      {children}
    </MobileContext.Provider>
  );
}

export function useMobile() {
  const ctx = useContext(MobileContext);
  if (!ctx) throw new Error('useMobile must be used inside MobileProvider');
  return ctx;
}
