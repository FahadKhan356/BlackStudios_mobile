import React, { createContext, useContext, useState } from 'react';
import {
  ALL_MOBILE_SERVICES,
  INITIAL_MOBILE_APPOINTMENTS,
  MOBILE_BARBERS,
} from '../data/mobileData';

const MobileContext = createContext(null);

export function MobileProvider({ children }) {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'services' | 'book-appointment' | 'appointments' | 'profile'
  const [selectedServiceIds, setSelectedServiceIds] = useState(['h3', 'b1']); // Default: Fade Cut + Beard Trim ($75, 60m)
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
  const [toast, setToast] = useState(null);
  const [qrPassModalOpen, setQrPassModalOpen] = useState(false);

  const showToast = (message, icon = 'check-circle') => {
    setToast({ message, icon });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  };

  const toggleService = (serviceId) => {
    const svc = ALL_MOBILE_SERVICES.find((s) => s.id === serviceId);
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(serviceId);
      if (exists) {
        showToast(`Removed: ${svc ? svc.name : 'Service'}`);
        return prev.filter((id) => id !== serviceId);
      } else {
        showToast(`Added: ${svc ? svc.name : 'Service'}`);
        return [...prev, serviceId];
      }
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

  const quickBookBarber = (barberId, customTime) => {
    setSelectedBarberId(barberId);
    if (customTime) setSelectedTimeSlot(customTime);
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
      : [ALL_MOBILE_SERVICES[2], ALL_MOBILE_SERVICES[5]]; // Fade Cut + Beard Trim fallback

  const totalPrice = effectiveServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = effectiveServices.reduce((sum, s) => sum + s.duration, 0);
  const currentBarber =
    MOBILE_BARBERS.find((b) => b.id === selectedBarberId) || MOBILE_BARBERS[0];

  const confirmBooking = () => {
    const serviceTitle = effectiveServices.map((s) => s.name).join(' + ');
    const newUpcoming = {
      id: `up-${Date.now()}`,
      timingBadge: selectedDateObj.fullLabel,
      timingIcon: 'schedule',
      isPrimaryTiming: true,
      status: 'Confirmed',
      barberRole: currentBarber.role,
      barberName: currentBarber.name,
      barberId: currentBarber.id,
      avatar: currentBarber.apptAvatar,
      serviceTitle,
      dateTimeText: `${selectedDateObj.fullLabel} • ${selectedTimeSlot}`,
      durationText: `${totalDuration} min appointment window`,
      locationTitle: '1214 Babcock Rd, Studio 4B',
      locationSub: 'San Antonio, TX • 2.4 miles',
      price: `$${totalPrice.toFixed(2)}`,
      primaryCard: true,
    };

    setAppointments((prev) => ({
      ...prev,
      upcoming: [newUpcoming, ...prev.upcoming],
    }));
    showToast(`Confirmed: ${selectedDateObj.fullLabel} at ${selectedTimeSlot}`);
    setActiveTab('appointments');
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

  return (
    <MobileContext.Provider
      value={{
        activeTab,
        setActiveTab,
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
        confirmBooking,
        cancelUpcomingAppointment,
        rescheduleUpcomingAppointment,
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
