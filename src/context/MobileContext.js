import React, { createContext, useContext, useEffect, useState } from 'react';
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

const EMPTY_APPOINTMENTS = {
  upcoming: [],
  past: [],
  cancelled: [],
};

const EMPTY_PROFILE = {
  name: '',
  firstName: 'Patron',
  phone: '',
  email: '',
  memberCode: '',
  referralCode: '',
  memberSince: String(new Date().getFullYear()),
  tier: 'TIER I • FOUNDING VIP',
  visitsCount: 0,
  attendanceScore: 100,
  beveragePref: 'Single-Malt / Espresso',
  smsAlerts: true,
  calendarSync: true,
};

const EMPTY_FORMULA = {
  fadeType: 'Low Drop Skin Fade',
  guardSize: '#1.5 Blend',
  topStyle: 'Textured Scissor Crop',
  neckline: 'Natural Tapered',
  beardStyle: 'Straight-Razor Cheek Sculpt',
  towelFinish: 'Warm Eucalyptus Steam',
  notes: '',
};

export function MobileProvider({ children }) {
  // End-to-end app stage: 'onboarding' | 'auth' | 'main'
  const [appStage, setAppStage] = useState('onboarding');
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Primary bottom tabs: 'home' | 'services' | 'book-appointment' | 'appointments' | 'profile'
  const [activeTab, setActiveTabState] = useState('home');

  // Pushed detail screen stack: [{ name: string, params?: object }]
  const [screenStack, setScreenStack] = useState([]);

  // 100% Live Cloud Firestore catalog state (zero hardcoded dummy records)
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState(null);
  const [studioInfo, setStudioInfo] = useState(null);
  const [services, setServices] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [lookbookItems, setLookbookItems] = useState([]);
  const [loyaltyRewards, setLoyaltyRewards] = useState([]);

  // Booking wizard state
  const [upcomingDays] = useState(() => buildUpcomingDays(7));
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [selectedBarberId, setSelectedBarberId] = useState(null);
  const [selectedDateObj, setSelectedDateObj] = useState(() => {
    const days = buildUpcomingDays(7);
    return days.find((d) => !d.closed) || days[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('02:00 PM');
  const [bookedSlotsSet, setBookedSlotsSet] = useState(() => new Set());
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [barberNotes, setBarberNotes] = useState('');
  const [appointments, setAppointments] = useState(EMPTY_APPOINTMENTS);
  const [lastBooking, setLastBooking] = useState(null);

  // Live patron profile, formula, bookmarks, notifications & loyalty state
  const [userProfile, setUserProfile] = useState(EMPTY_PROFILE);
  const [barberFormula, setBarberFormula] = useState(EMPTY_FORMULA);
  const [savedLookIds, setSavedLookIds] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const [redeemedRewardIds, setRedeemedRewardIds] = useState([]);
  const [loyaltyLedger, setLoyaltyLedger] = useState([]);

  // Global UI overlays
  const [toast, setToast] = useState(null);
  const [qrPassModalOpen, setQrPassModalOpen] = useState(false);

  const showToast = (message, icon = 'check-circle') => {
    setToast({ message, icon });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  };

  const applyFirestoreProfile = (profileDoc) => {
    if (!profileDoc) return;
    setUserProfile((prev) => ({
      ...prev,
      name: profileDoc.name || prev.name,
      firstName:
        profileDoc.firstName ||
        (profileDoc.name ? profileDoc.name.split(' ')[0] : prev.firstName),
      phone: profileDoc.phone ?? '',
      email: profileDoc.email ?? '',
      memberSince: profileDoc.memberSince || prev.memberSince,
      memberCode: profileDoc.memberCode || '',
      referralCode: profileDoc.referralCode || '',
      tier: profileDoc.tier || prev.tier,
      visitsCount:
        typeof profileDoc.visitsCount === 'number'
          ? profileDoc.visitsCount
          : 0,
      attendanceScore:
        typeof profileDoc.attendanceScore === 'number'
          ? profileDoc.attendanceScore
          : 100,
      smsAlerts: profileDoc.preferences?.smsAlerts ?? true,
      calendarSync: profileDoc.preferences?.calendarSync ?? true,
      beveragePref:
        profileDoc.preferences?.beveragePref || 'Single-Malt / Espresso',
    }));
    setLoyaltyPoints(
      typeof profileDoc.loyaltyPoints === 'number'
        ? profileDoc.loyaltyPoints
        : 0
    );
    setSavedLookIds(
      Array.isArray(profileDoc.savedLookIds) ? profileDoc.savedLookIds : []
    );
    if (profileDoc.barberFormula) {
      setBarberFormula((prev) => ({
        ...prev,
        ...profileDoc.barberFormula,
      }));
      if (profileDoc.barberFormula.notes !== undefined) {
        setBarberNotes(profileDoc.barberFormula.notes);
      }
    }
  };

  const refreshCatalog = async () => {
    setCatalogLoading(true);
    setCatalogError(null);
    try {
      const live = await fetchStudioCatalog();
      if (live.studio) {
        const todayName = new Date().toLocaleDateString('en-US', {
          weekday: 'long',
        });
        setStudioInfo({
          ...live.studio,
          weeklyHours: Array.isArray(live.studio.weeklyHours)
            ? live.studio.weeklyHours.map((h) => ({
                day: h.day,
                hours: h.label || h.hours || '',
                isToday: h.day === todayName,
              }))
            : [],
          loungeMenu: Array.isArray(live.studio.loungeMenu)
            ? live.studio.loungeMenu
            : [],
        });
      }
      setServices(live.services);
      setBarbers(live.barbers);
      setLookbookItems(live.lookbook);
      setLoyaltyRewards(live.loyaltyRewards);

      if (live.barbers.length > 0) {
        setSelectedBarberId((prev) => prev || live.barbers[0].id);
      }
      if (live.services.length > 0) {
        setSelectedServiceIds((prev) =>
          prev.length > 0 ? prev : [live.services[0].id]
        );
      }
    } catch (err) {
      setCatalogError(err?.message || 'Unable to load studio catalog.');
    } finally {
      setCatalogLoading(false);
    }
  };

  useEffect(() => {
    refreshCatalog();
  }, []);

  // Subscribe to live users/{uid} profile document when signed in
  useEffect(() => {
    if (!authUser) {
      setUserProfile(EMPTY_PROFILE);
      setBarberFormula(EMPTY_FORMULA);
      setSavedLookIds([]);
      setLoyaltyPoints(0);
      return () => {};
    }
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
      setAppointments(EMPTY_APPOINTMENTS);
      return () => {};
    }
    const unsub = subscribeUserAppointments(
      authUser.uid,
      (liveGroups) => setAppointments(liveGroups),
      () => {}
    );
    return () => unsub();
  }, [authUser]);

  // Subscribe to live notifications, redeemedRewards, and loyaltyLedger when signed in
  useEffect(() => {
    if (!authUser) {
      setNotifications([]);
      setRedeemedRewardIds([]);
      setLoyaltyLedger([]);
      return () => {};
    }

    const unsubNotifs = subscribeUserNotifications(
      authUser.uid,
      (liveNotifs) => setNotifications(liveNotifs),
      () => {}
    );

    const unsubRedeemed = subscribeUserRedeemedRewards(
      authUser.uid,
      (items) => setRedeemedRewardIds(items.map((r) => r.rewardId || r.id)),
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
          // Handled via live subscription once connected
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
      showToast(err?.message || 'Unable to sign out right now', 'error-outline');
      return;
    }
    setAuthUser(null);
    setScreenStack([]);
    setLastBooking(null);
    setAppStage('auth');
    showToast('Signed out of BlackLine Studios', 'logout');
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
      : services.length > 0
      ? [services[0]]
      : [];

  const totalPrice = effectiveServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = effectiveServices.reduce((sum, s) => sum + s.duration, 0);
  const currentBarber =
    barbers.find((b) => b.id === selectedBarberId) || barbers[0] || null;

  const confirmBooking = async () => {
    if (bookingSubmitting) return false;
    if (!currentBarber || effectiveServices.length === 0) {
      showToast('Please select a service and specialist first.', 'error-outline');
      return false;
    }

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
        patronName: userProfile.name || 'VIP Patron',
        patronPhone: userProfile.phone || '',
        barber: currentBarber,
        services: effectiveServices,
        dateKey: selectedDateObj.dateKey,
        dateFullLabel: selectedDateObj.fullLabel,
        timeSlotLabel: selectedTimeSlot,
        barberNotes,
      });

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
    if (!target || !authUser) return;

    try {
      await cancelAppointmentTransaction({
        appointmentId: target.id,
        slotLockId: target.slotLockId,
      });
      showToast('Appointment cancelled & chair slot released', 'event-busy');
    } catch (err) {
      showToast(err?.message || 'Could not cancel appointment', 'error-outline');
    }
  };

  const rescheduleUpcomingAppointment = async (
    apptId,
    newDateTimeText,
    newDateKey,
    newTimeSlotLabel
  ) => {
    const target = appointments.upcoming.find((a) => a.id === apptId);
    if (!authUser || !target || !newDateKey || !newTimeSlotLabel) return;

    try {
      await rescheduleAppointmentTransaction({
        appointment: target,
        newDateKey,
        newTimeSlotLabel,
        userId: authUser.uid,
      });
      showToast(`Rescheduled to ${newDateTimeText}`, 'event-available');
    } catch (err) {
      showToast(
        err?.message || 'Unable to reschedule to that slot',
        'error-outline'
      );
    }
  };

  const syncAppointmentCalendar = async (apptId) => {
    if (!authUser || !apptId) return;
    try {
      await markAppointmentCalendarSynced(apptId);
      showToast('Event synchronized to device calendar', 'event-available');
    } catch (err) {
      showToast(err?.message || 'Could not update calendar sync', 'error-outline');
    }
  };

  // Lookbook helpers (persisted to Firestore users/{uid}.savedLookIds)
  const toggleSaveLook = async (lookId) => {
    if (!authUser) {
      showToast('Sign in to save looks to your profile', 'lock');
      return;
    }
    const exists = savedLookIds.includes(lookId);
    const nextIds = exists
      ? savedLookIds.filter((id) => id !== lookId)
      : [...savedLookIds, lookId];

    setSavedLookIds(nextIds);
    try {
      await updatePatronSavedLooksDoc(authUser.uid, nextIds);
      showToast(
        exists ? 'Removed from saved looks' : 'Saved to your lookbook',
        exists ? 'bookmark-border' : 'bookmark'
      );
    } catch (err) {
      setSavedLookIds(savedLookIds);
      showToast(err?.message || 'Unable to update saved looks', 'error-outline');
    }
  };

  // Notifications helpers (persisted read: true to Firestore)
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = async (id) => {
    if (!authUser || !id) return;
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    try {
      await markUserNotificationReadDoc(authUser.uid, id);
    } catch (err) {
      showToast(err?.message || 'Unable to update notification', 'error-outline');
    }
  };

  const markAllNotificationsRead = async () => {
    if (!authUser) return;
    const unreadLiveIds = notifications.filter((n) => !n.read).map((n) => n.id);
    if (unreadLiveIds.length === 0) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      await markAllUserNotificationsReadDocs(authUser.uid, unreadLiveIds);
      showToast('All studio notifications marked read');
    } catch (err) {
      showToast(
        err?.message || 'Unable to mark notifications read',
        'error-outline'
      );
    }
  };

  // Loyalty redemption info (points/redemptions are server-verified by studio desk)
  const redeemReward = (reward) => {
    if (redeemedRewardIds.includes(reward.id)) {
      showToast('Perk is already active on your VIP pass', 'verified');
      return;
    }
    if (loyaltyPoints < reward.points) {
      showToast(
        `Need ${reward.points - loyaltyPoints} more pts to unlock`,
        'lock'
      );
      return;
    }
    showToast(
      `Show your VIP QR Pass at the desk to claim ${reward.title}`,
      'qr-code-2'
    );
    setQrPassModalOpen(true);
  };

  // Profile & formula helpers (persisted to Firestore users/{uid})
  const updateUserProfile = async (patch) => {
    if (!authUser) return;
    const optimistic = { ...userProfile, ...patch };
    if (patch.name) {
      optimistic.firstName =
        patch.name.trim().split(' ')[0] || userProfile.firstName;
    }
    setUserProfile(optimistic);

    try {
      await updatePatronProfileDoc(authUser.uid, userProfile, patch);
    } catch (err) {
      showToast(
        err?.message || 'Could not sync profile update to cloud',
        'error-outline'
      );
    }
  };

  const updateBarberFormula = async (patch) => {
    if (!authUser) return;
    setBarberFormula((prev) => ({ ...prev, ...patch }));
    if (patch.notes !== undefined) setBarberNotes(patch.notes);

    try {
      await updatePatronFormulaDoc(authUser.uid, barberFormula, patch);
    } catch (err) {
      showToast(
        err?.message || 'Could not sync barber formula to cloud',
        'error-outline'
      );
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
        catalogError,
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
