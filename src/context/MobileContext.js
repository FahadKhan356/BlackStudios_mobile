import React, { createContext, useContext, useState } from 'react';
import {
  ALL_MOBILE_SERVICES,
  INITIAL_MOBILE_APPOINTMENTS,
  INITIAL_NOTIFICATIONS,
  MOBILE_BARBERS,
} from '../data/mobileData';

const MobileContext = createContext(null);

export function MobileProvider({ children }) {
  // End-to-end app stage: 'onboarding' | 'auth' | 'main'
  const [appStage, setAppStage] = useState('onboarding');

  // Primary bottom tabs: 'home' | 'services' | 'book-appointment' | 'appointments' | 'profile'
  const [activeTab, setActiveTabState] = useState('home');

  // Pushed detail screen stack: [{ name: string, params?: object }]
  const [screenStack, setScreenStack] = useState([]);

  // Booking wizard state
  const [selectedServiceIds, setSelectedServiceIds] = useState(['h3', 'b1']);
  const [selectedBarberId, setSelectedBarberId] = useState('mateo');
  const [selectedDateObj, setSelectedDateObj] = useState({
    dayName: 'Tue',
    dayNum: '15',
    fullLabel: 'Tue, Oct 15',
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('02:00 PM');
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

  // Loyalty rewards
  const [loyaltyPoints, setLoyaltyPoints] = useState(840);
  const [redeemedRewardIds, setRedeemedRewardIds] = useState([]);

  // Global UI overlays
  const [toast, setToast] = useState(null);
  const [qrPassModalOpen, setQrPassModalOpen] = useState(false);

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
    const svc = ALL_MOBILE_SERVICES.find((s) => s.id === serviceId);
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
    const svc = ALL_MOBILE_SERVICES.find((s) => s.id === serviceId);
    if (svc) showToast(`Selected ${svc.name} for booking`);
  };

  const quickBookBarber = (barberId, customTime, customServiceId) => {
    setSelectedBarberId(barberId);
    if (customTime) setSelectedTimeSlot(customTime);
    if (customServiceId) setSelectedServiceIds([customServiceId]);
    setActiveTab('book-appointment');
    const barb = MOBILE_BARBERS.find((b) => b.id === barberId);
    if (barb) showToast(`Booking with ${barb.name}`);
  };

  const selectedServicesList = ALL_MOBILE_SERVICES.filter((s) =>
    selectedServiceIds.includes(s.id)
  );

  const effectiveServices =
    selectedServicesList.length > 0
      ? selectedServicesList
      : [ALL_MOBILE_SERVICES[2], ALL_MOBILE_SERVICES[5]];

  const totalPrice = effectiveServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = effectiveServices.reduce((sum, s) => sum + s.duration, 0);
  const currentBarber =
    MOBILE_BARBERS.find((b) => b.id === selectedBarberId) || MOBILE_BARBERS[0];

  const confirmBooking = () => {
    const serviceTitle = effectiveServices.map((s) => s.name).join(' + ');
    const refNumber = `#BLS-${Math.floor(8100 + Math.random() * 1800)}`;
    const newUpcoming = {
      id: `up-${Date.now()}`,
      refCode: refNumber,
      timingBadge: selectedDateObj.fullLabel,
      timingIcon: 'schedule',
      isPrimaryTiming: true,
      status: 'Confirmed',
      barberRole: currentBarber.role,
      barberCraftTitle: currentBarber.craftTitle,
      barberRating: currentBarber.rating,
      barberName: currentBarber.name,
      barberId: currentBarber.id,
      avatar: currentBarber.apptAvatar,
      serviceTitle,
      dateTimeText: `${selectedDateObj.fullLabel}, 2024 • ${selectedTimeSlot}`,
      durationText: `${totalDuration} mins`,
      locationTitle: 'BlackLine Studios Flagship',
      locationSub: '1214 Babcock Rd, San Antonio, TX 78201',
      price: `$${totalPrice.toFixed(2)}`,
      primaryCard: true,
    };

    setAppointments((prev) => ({
      ...prev,
      upcoming: [newUpcoming, ...prev.upcoming],
    }));
    setLastBooking(newUpcoming);
    setLoyaltyPoints((pts) => pts + Math.round(totalPrice));
    showToast(`Confirmed: ${refNumber}`);
    setScreenStack([{ name: 'booking-success', params: { booking: newUpcoming } }]);
  };

  const cancelUpcomingAppointment = (apptId) => {
    const target = appointments.upcoming.find((a) => a.id === apptId);
    if (!target) return;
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

  const rescheduleUpcomingAppointment = (apptId, newDateTimeText) => {
    setAppointments((prev) => ({
      ...prev,
      upcoming: prev.upcoming.map((a) =>
        a.id === apptId ? { ...a, dateTimeText: newDateTimeText } : a
      ),
    }));
    showToast(`Rescheduled to ${newDateTimeText}`);
  };

  // Lookbook helpers
  const toggleSaveLook = (lookId) => {
    setSavedLookIds((prev) => {
      const exists = prev.includes(lookId);
      showToast(exists ? 'Removed from saved looks' : 'Saved to your lookbook', exists ? 'bookmark-border' : 'bookmark');
      return exists ? prev.filter((id) => id !== lookId) : [...prev, lookId];
    });
  };

  // Notifications helpers
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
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

  // Profile & formula helpers
  const updateUserProfile = (patch) => {
    setUserProfile((prev) => {
      const updated = { ...prev, ...patch };
      if (patch.name) {
        updated.firstName = patch.name.trim().split(' ')[0] || prev.firstName;
      }
      return updated;
    });
  };

  const updateBarberFormula = (patch) => {
    setBarberFormula((prev) => ({ ...prev, ...patch }));
    if (patch.notes) setBarberNotes(patch.notes);
  };

  return (
    <MobileContext.Provider
      value={{
        appStage,
        setAppStage,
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
        selectedTimeSlot,
        setSelectedTimeSlot,
        barberNotes,
        setBarberNotes,
        appointments,
        lastBooking,
        confirmBooking,
        cancelUpcomingAppointment,
        rescheduleUpcomingAppointment,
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
