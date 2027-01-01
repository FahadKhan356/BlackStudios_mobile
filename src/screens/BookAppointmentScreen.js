import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/obsidianTheme';
import { to24HourSlot } from '../db/firestoreSchema';
import { useMobile } from '../context/MobileContext';

const MORNING_SLOTS = [
  { time: '09:30 AM' },
  { time: '10:30 AM' },
  { time: '11:15 AM' },
];

const AFTERNOON_SLOTS = [
  { time: '01:00 PM' },
  { time: '02:00 PM' },
  { time: '03:00 PM' },
  { time: '04:15 PM' },
];

const EVENING_SLOTS = [
  { time: '05:30 PM' },
  { time: '06:15 PM' },
];

export default function BookAppointmentScreen() {
  const {
    effectiveServices,
    selectedServiceIds,
    toggleService,
    totalPrice,
    totalDuration,
    currentBarber,
    selectedBarberId,
    setSelectedBarberId,
    selectedDateObj,
    setSelectedDateObj,
    upcomingDays,
    selectedTimeSlot,
    setSelectedTimeSlot,
    bookedSlotsSet,
    bookingSubmitting,
    barberNotes,
    setBarberNotes,
    userProfile,
    confirmBooking,
    catalogLoading,
    catalogError,
    refreshCatalog,
    services,
    barbers,
    showToast,
  } = useMobile();

  const [barberPickerOpen, setBarberPickerOpen] = useState(false);
  const [servicePickerOpen, setServicePickerOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const daysToRender = upcomingDays || [];
  const isSlotTaken = (slot) =>
    Boolean(bookedSlotsSet && bookedSlotsSet.has(to24HourSlot(slot.time)));

  const serviceSummaryTitle =
    effectiveServices.map((s) => s.name).join(' + ') || 'Select a service';

  if (!currentBarber) {
    return (
      <View
        style={[
          styles.container,
          { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14 },
        ]}
      >
        {catalogLoading ? (
          <>
            <ActivityIndicator color={COLORS.primary} size="large" />
            <Text
              style={{
                color: COLORS.onSurfaceVariant,
                fontSize: 13,
              }}
            >
              Loading live studio schedule...
            </Text>
          </>
        ) : (
          <>
            <MaterialIcons
              name="cloud-off"
              size={38}
              color={COLORS.primary}
            />
            <Text
              style={{
                color: COLORS.onSurface,
                fontSize: 16,
                fontWeight: '600',
              }}
            >
              Unable to Load Studio Schedule
            </Text>
            <Text
              style={{
                color: COLORS.onSurfaceVariant,
                fontSize: 12,
                textAlign: 'center',
                maxWidth: 280,
              }}
            >
              {catalogError ||
                'Check your internet connection and tap Retry to sync live barbers and slots.'}
            </Text>
            <TouchableOpacity
              style={[styles.confirmBtn, { paddingHorizontal: 24 }]}
              onPress={refreshCatalog}
              activeOpacity={0.85}
            >
              <MaterialIcons
                name="refresh"
                size={18}
                color={COLORS.onPrimaryFixed}
              />
              <Text style={styles.confirmBtnText}>Retry Live Sync</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Step Indicator */}
      <View style={styles.stepBlock}>
        <View style={styles.stepTopRow}>
          <Text style={styles.stepCountText}>STEP 3 OF 5</Text>
          <Text style={styles.stepTitleRight}>Date &amp; Time</Text>
        </View>

        <View style={styles.progressBarGrid}>
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={[styles.progressSegment, styles.progressActiveGlow]} />
          <View style={styles.progressSegment} />
          <View style={styles.progressSegment} />
        </View>

        <View style={styles.stepLabelsRow}>
          <TouchableOpacity onPress={() => setServicePickerOpen(true)}>
            <Text style={styles.stepLabelDone}>Service</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setBarberPickerOpen(true)}>
            <Text style={styles.stepLabelDone}>Barber</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabelCurrent}>Schedule</Text>
          <Text style={styles.stepLabelMuted}>Details</Text>
          <TouchableOpacity onPress={() => setReviewModalOpen(true)}>
            <Text style={styles.stepLabelMuted}>Review</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Booking Context Card (Selected Service & Barber) */}
      <View style={styles.contextCard}>
        {/* Service Row */}
        <View style={styles.contextRow}>
          <View style={styles.contextRowLeft}>
            <View style={styles.contextIconBox}>
              <MaterialIcons
                name="content-cut"
                size={20}
                color={COLORS.primary}
              />
            </View>
            <View style={styles.contextTitles}>
              <Text style={styles.contextPrimaryText} numberOfLines={1}>
                {serviceSummaryTitle}
              </Text>
              <Text style={styles.contextSubText}>
                ${totalPrice.toFixed(2)} • {totalDuration} mins
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.contextActionBtn}
            onPress={() => setServicePickerOpen(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.contextActionBtnText}>EDIT</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* Barber Row */}
        <View style={styles.contextRow}>
          <View style={styles.contextRowLeft}>
            <View style={styles.barberMiniAvatarWrap}>
              <Image
                source={{ uri: currentBarber.bookingAvatar }}
                style={styles.barberMiniAvatar}
              />
              <View style={styles.barberCheckBadge}>
                <Text style={styles.barberCheckBadgeText}>✓</Text>
              </View>
            </View>
            <View style={styles.contextTitles}>
              <View style={styles.barberNameStarRow}>
                <Text style={styles.contextPrimaryText}>
                  {currentBarber.name}
                </Text>
                <View style={styles.inlineStarRow}>
                  <MaterialIcons
                    name="star"
                    size={13}
                    color={COLORS.primary}
                  />
                  <Text style={styles.inlineStarText}>
                    {currentBarber.rating}
                  </Text>
                </View>
              </View>
              <Text style={styles.contextSubText}>
                {currentBarber.craftTitle}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.contextActionBtn}
            onPress={() => setBarberPickerOpen(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.contextActionBtnText}>CHANGE</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Date Selection Section */}
      <View style={styles.sectionBlock}>
        <View style={styles.dateHeaderRow}>
          <View style={styles.dateHeaderLeft}>
            <Text style={styles.sectionTitle}>Select Date</Text>
            <View style={styles.monthPill}>
              <Text style={styles.monthPillText}>
                {selectedDateObj.monthYearLabel || 'Upcoming Week'}
              </Text>
            </View>
          </View>
          <View style={styles.weekArrowsRow}>
              <TouchableOpacity
                style={styles.weekArrowBtn}
                onPress={() => showToast('Showing live 7-day booking window')}
              >
                <MaterialIcons
                  name="chevron-left"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.weekArrowBtn}
                onPress={() => showToast('Showing live 7-day booking window')}
              >
              <MaterialIcons
                name="chevron-right"
                size={18}
                color={COLORS.onSurfaceVariant}
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysScrollRow}
        >
          {daysToRender.map((d) => {
            const isSelected = selectedDateObj.dateKey
              ? selectedDateObj.dateKey === d.dateKey
              : selectedDateObj.dayNum === d.dayNum;
            if (d.closed) {
              return (
                <View key={d.dayNum} style={styles.dayCardClosed}>
                  <Text style={styles.dayNameClosed}>
                    {d.dayName.toUpperCase()}
                  </Text>
                  <Text style={styles.dayNumClosed}>{d.dayNum}</Text>
                  <Text style={styles.closedTag}>CLOSED</Text>
                </View>
              );
            }
            return (
              <TouchableOpacity
                key={d.dayNum}
                style={[styles.dayCard, isSelected && styles.dayCardActive]}
                activeOpacity={0.85}
                onPress={() => setSelectedDateObj(d)}
              >
                <Text
                  style={[styles.dayName, isSelected && styles.dayNameActive]}
                >
                  {d.dayName.toUpperCase()}
                </Text>
                <Text
                  style={[styles.dayNum, isSelected && styles.dayNumActive]}
                >
                  {d.dayNum}
                </Text>
                <View
                  style={[
                    styles.dayDot,
                    d.hasDot && styles.dayDotVisible,
                    isSelected && styles.dayDotActive,
                  ]}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Time Slots Segmented by Time of Day */}
      <View style={styles.sectionBlock}>
        <View style={styles.timesHeaderRow}>
          <Text style={styles.sectionTitle}>Available Times</Text>
          <View style={styles.slotDurationRight}>
            <MaterialIcons name="schedule" size={15} color={COLORS.primary} />
            <Text style={styles.slotDurationText}>
              {totalDuration} min slot
            </Text>
          </View>
        </View>

        {/* Morning Section */}
        <View style={styles.timeGroup}>
          <View style={styles.timeGroupHeader}>
            <MaterialIcons
              name="wb-twilight"
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.timeGroupLabel}>MORNING</Text>
          </View>
          <View style={styles.slotsGrid}>
            {MORNING_SLOTS.map((slot) => {
              const isSelected = selectedTimeSlot === slot.time;
              if (isSlotTaken(slot)) {
                return (
                  <View key={slot.time} style={styles.slotChipLocked}>
                    <Text style={styles.slotChipTextLocked}>{slot.time}</Text>
                    <MaterialIcons
                      name="lock"
                      size={12}
                      color="rgba(210, 196, 181, 0.3)"
                      style={styles.lockIcon}
                    />
                  </View>
                );
              }
              return (
                <TouchableOpacity
                  key={slot.time}
                  style={[
                    styles.slotChip,
                    isSelected && styles.slotChipSelected,
                  ]}
                  onPress={() => setSelectedTimeSlot(slot.time)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.slotChipText,
                      isSelected && styles.slotChipTextSelected,
                    ]}
                  >
                    {slot.time}
                  </Text>
                  {isSelected && <View style={styles.slotActiveDot} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Afternoon Section */}
        <View style={styles.timeGroup}>
          <View style={styles.timeGroupHeader}>
            <MaterialIcons name="light-mode" size={16} color={COLORS.primary} />
            <Text style={styles.timeGroupLabel}>AFTERNOON</Text>
          </View>
          <View style={styles.slotsGrid}>
            {AFTERNOON_SLOTS.map((slot) => {
              const isSelected = selectedTimeSlot === slot.time;
              if (isSlotTaken(slot)) {
                return (
                  <View key={slot.time} style={styles.slotChipLocked}>
                    <Text style={styles.slotChipTextLocked}>{slot.time}</Text>
                    <MaterialIcons
                      name="lock"
                      size={12}
                      color="rgba(210, 196, 181, 0.3)"
                      style={styles.lockIcon}
                    />
                  </View>
                );
              }
              return (
                <TouchableOpacity
                  key={slot.time}
                  style={[
                    styles.slotChip,
                    isSelected && styles.slotChipSelected,
                  ]}
                  onPress={() => setSelectedTimeSlot(slot.time)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.slotChipText,
                      isSelected && styles.slotChipTextSelected,
                    ]}
                  >
                    {slot.time}
                  </Text>
                  {isSelected && <View style={styles.slotActiveDot} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Evening Section */}
        <View style={styles.timeGroup}>
          <View style={styles.timeGroupHeader}>
            <MaterialIcons name="dark-mode" size={16} color={COLORS.primary} />
            <Text style={styles.timeGroupLabel}>EVENING</Text>
          </View>
          <View style={styles.slotsGrid}>
            {EVENING_SLOTS.map((slot) => {
              const isSelected = selectedTimeSlot === slot.time;
              if (isSlotTaken(slot)) {
                return (
                  <View key={slot.time} style={styles.slotChipLocked}>
                    <Text style={styles.slotChipTextLocked}>{slot.time}</Text>
                    <MaterialIcons
                      name="lock"
                      size={12}
                      color="rgba(210, 196, 181, 0.3)"
                      style={styles.lockIcon}
                    />
                  </View>
                );
              }
              return (
                <TouchableOpacity
                  key={slot.time}
                  style={[
                    styles.slotChip,
                    isSelected && styles.slotChipSelected,
                  ]}
                  onPress={() => setSelectedTimeSlot(slot.time)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.slotChipText,
                      isSelected && styles.slotChipTextSelected,
                    ]}
                  >
                    {slot.time}
                  </Text>
                  {isSelected && <View style={styles.slotActiveDot} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      {/* Client Details & Custom Barber Note */}
      <View style={styles.sectionBlock}>
        <Text style={styles.sectionTitle}>Guest &amp; Appointment Notes</Text>
        <View style={styles.guestCard}>
          <View style={styles.guestTopRow}>
            <View style={styles.guestLeft}>
              <View style={styles.guestBadgeIcon}>
                <MaterialIcons name="badge" size={18} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.guestName}>{userProfile.name}</Text>
                <Text style={styles.guestPhone}>
                  {userProfile.phone || userProfile.email || 'VIP Patron'}
                </Text>
              </View>
            </View>
            <View style={styles.verifiedVipTag}>
              <Text style={styles.verifiedVipTagText}>VERIFIED VIP</Text>
            </View>
          </View>

          <View style={styles.notesFieldBlock}>
            <Text style={styles.notesLabel}>
              NOTES FOR {currentBarber.name.split(' ')[0].toUpperCase()}{' '}
              (OPTIONAL)
            </Text>
            <View style={styles.notesInputBox}>
              <TextInput
                style={styles.notesInput}
                multiline
                numberOfLines={2}
                placeholder="e.g. Skin taper on sides, trim neckline straight..."
                placeholderTextColor="rgba(210, 196, 181, 0.4)"
                value={barberNotes}
                onChangeText={setBarberNotes}
              />
              <MaterialIcons
                name="edit-note"
                size={18}
                color="rgba(210, 196, 181, 0.5)"
                style={styles.notesEditIcon}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Cancellation Policy Callout */}
      <View style={styles.policyCallout}>
        <MaterialIcons
          name="verified-user"
          size={18}
          color={COLORS.primary}
          style={{ marginTop: 2 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.policyTitle}>Flexible 2-Hour Cancellation</Text>
          <Text style={styles.policyBody}>
            No upfront charges. Easily reschedule or cancel directly from your
            profile without penalty.
          </Text>
        </View>
      </View>

      {/* Sticky-styled Review & Pay Summary Card */}
      <View style={styles.summaryConfirmCard}>
        <View style={styles.summaryConfirmTop}>
          <View>
            <Text style={styles.summaryMiniLabel}>SCHEDULED SLOT</Text>
            <Text style={styles.summarySlotValue}>
              {selectedDateObj.fullLabel} • {selectedTimeSlot}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.summaryMiniLabel}>SERVICE TOTAL</Text>
            <Text style={styles.summaryPriceBig}>
              ${totalPrice.toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={styles.paymentNoteRow}>
          <View style={styles.paymentNoteLeft}>
            <MaterialIcons
              name="storefront"
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.paymentDueText}>Payment due in studio</Text>
          </View>
          <Text style={styles.paymentMethodsText}>
            CASH • CARD • APPLE PAY
          </Text>
        </View>

        <TouchableOpacity
          style={styles.confirmBtn}
          activeOpacity={0.85}
          onPress={() => setReviewModalOpen(true)}
        >
          <Text style={styles.confirmBtnText}>
            Review &amp; Confirm Appointment
          </Text>
          <MaterialIcons
            name="arrow-forward"
            size={18}
            color={COLORS.onPrimaryFixed}
          />
        </TouchableOpacity>
      </View>

      {/* MODAL: Barber Switcher */}
      <Modal
        visible={barberPickerOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setBarberPickerOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalSheetTitle}>Choose Master Barber</Text>
              <TouchableOpacity
                style={styles.modalCloseCircle}
                onPress={() => setBarberPickerOpen(false)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 10 }}>
              {barbers.map((barb) => {
                const active = selectedBarberId === barb.id;
                return (
                  <TouchableOpacity
                    key={barb.id}
                    style={[
                      styles.pickerRow,
                      active && styles.pickerRowActive,
                    ]}
                    onPress={() => {
                      setSelectedBarberId(barb.id);
                      setBarberPickerOpen(false);
                      showToast(`Selected ${barb.name}`);
                    }}
                  >
                    <Image
                      source={{ uri: barb.avatar }}
                      style={styles.pickerAvatar}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.pickerName}>{barb.name}</Text>
                      <Text style={styles.pickerRole}>
                        {barb.role} • ★{barb.rating} ({barb.specialty})
                      </Text>
                    </View>
                    <MaterialIcons
                      name={
                        active ? 'radio-button-checked' : 'radio-button-unchecked'
                      }
                      size={22}
                      color={active ? COLORS.primary : COLORS.outline}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL: Service Switcher */}
      <Modal
        visible={servicePickerOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setServicePickerOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, { maxHeight: '78%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalSheetTitle}>
                Customize Selected Services
              </Text>
              <TouchableOpacity
                style={styles.modalCloseCircle}
                onPress={() => setServicePickerOpen(false)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <ScrollView style={{ marginVertical: 8 }}>
              <View style={{ gap: 8 }}>
                {services.map((svc) => {
                  const active = selectedServiceIds.includes(svc.id);
                  return (
                    <TouchableOpacity
                      key={svc.id}
                      style={[
                        styles.pickerRow,
                        active && styles.pickerRowActive,
                      ]}
                      onPress={() => toggleService(svc.id)}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={styles.pickerName}>{svc.name}</Text>
                        <Text style={styles.pickerRole}>
                          ${svc.price} • {svc.duration} min
                        </Text>
                      </View>
                      <MaterialIcons
                        name={active ? 'check-circle' : 'add-circle-outline'}
                        size={22}
                        color={active ? COLORS.primary : COLORS.outline}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={() => setServicePickerOpen(false)}
            >
              <Text style={styles.confirmBtnText}>
                Done (${totalPrice.toFixed(2)} • {totalDuration}m)
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL: Final Review & Confirm */}
      <Modal
        visible={reviewModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setReviewModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.stepCountText}>STEP 5 OF 5 • REVIEW</Text>
              <TouchableOpacity
                style={styles.modalCloseCircle}
                onPress={() => setReviewModalOpen(false)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalSheetTitle}>
              Confirm Studio Reservation
            </Text>

            <View style={styles.reviewSummaryBox}>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Specialist</Text>
                <Text style={styles.reviewVal}>{currentBarber.name}</Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Treatments</Text>
                <Text style={styles.reviewVal}>{serviceSummaryTitle}</Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Date &amp; Time</Text>
                <Text style={styles.reviewVal}>
                  {selectedDateObj.fullLabel} • {selectedTimeSlot}
                </Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Location</Text>
                <Text style={styles.reviewVal}>
                  1214 Babcock Rd, Studio 4B
                </Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Due in Studio</Text>
                <Text style={[styles.reviewVal, { color: COLORS.primary }]}>
                  ${totalPrice.toFixed(2)}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.confirmBtn,
                bookingSubmitting && { opacity: 0.7 },
              ]}
              disabled={bookingSubmitting}
              onPress={async () => {
                const ok = await confirmBooking();
                if (ok) {
                  setReviewModalOpen(false);
                }
              }}
            >
              {bookingSubmitting ? (
                <ActivityIndicator color={COLORS.onPrimaryFixed} />
              ) : (
                <MaterialIcons
                  name="verified"
                  size={18}
                  color={COLORS.onPrimaryFixed}
                />
              )}
              <Text style={styles.confirmBtnText}>
                {bookingSubmitting
                  ? 'Locking Chair Slot...'
                  : 'Lock In Reservation Now'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 115,
    gap: 22,
  },
  stepBlock: {
    gap: 6,
  },
  stepTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepCountText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  stepTitleRight: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  progressBarGrid: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 2,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 99,
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  progressActive: {
    backgroundColor: COLORS.primary,
  },
  progressActiveGlow: {
    backgroundColor: COLORS.primary,
  },
  stepLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  stepLabelDone: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(236, 191, 132, 0.8)',
  },
  stepLabelCurrent: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  stepLabelMuted: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  contextCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  contextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contextRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 8,
  },
  contextIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contextTitles: {
    flex: 1,
  },
  contextPrimaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  contextSubText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  contextActionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: COLORS.surfaceContainer,
  },
  contextActionBtnText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  barberMiniAvatarWrap: {
    position: 'relative',
  },
  barberMiniAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  barberCheckBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barberCheckBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.onPrimary,
  },
  barberNameStarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  inlineStarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  inlineStarText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  sectionBlock: {
    gap: 10,
  },
  dateHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  monthPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(236, 191, 132, 0.12)',
  },
  monthPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
  },
  weekArrowsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  weekArrowBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysScrollRow: {
    gap: 10,
    paddingVertical: 4,
  },
  dayCard: {
    width: 58,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCardActive: {
    backgroundColor: COLORS.primary,
  },
  dayName: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.7,
    color: COLORS.onSurfaceVariant,
  },
  dayNameActive: {
    color: COLORS.onPrimary,
    fontWeight: '700',
  },
  dayNum: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 4,
  },
  dayNumActive: {
    color: COLORS.onPrimary,
    fontWeight: '700',
  },
  dayDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'transparent',
    marginTop: 6,
  },
  dayDotVisible: {
    backgroundColor: 'rgba(236, 191, 132, 0.4)',
  },
  dayDotActive: {
    backgroundColor: COLORS.onPrimary,
  },
  dayCardClosed: {
    width: 58,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.45,
  },
  dayNameClosed: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  dayNumClosed: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
  },
  closedTag: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
  },
  timesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  slotDurationRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  slotDurationText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  timeGroup: {
    gap: 8,
    marginTop: 4,
  },
  timeGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timeGroupLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.onSurfaceVariant,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotChip: {
    width: '31%',
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  slotChipSelected: {
    backgroundColor: 'rgba(236, 191, 132, 0.16)',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  slotChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  slotChipTextSelected: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  slotActiveDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  slotChipLocked: {
    width: '31%',
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  slotChipTextLocked: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(210, 196, 181, 0.3)',
    textDecorationLine: 'line-through',
  },
  lockIcon: {
    position: 'absolute',
    right: 6,
  },
  guestCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  guestTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  guestLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  guestBadgeIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  guestPhone: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  verifiedVipTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    backgroundColor: 'rgba(236, 191, 132, 0.12)',
  },
  verifiedVipTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  notesFieldBlock: {
    gap: 6,
  },
  notesLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.onSurfaceVariant,
  },
  notesInputBox: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 8,
    padding: 10,
    position: 'relative',
  },
  notesInput: {
    color: COLORS.onSurface,
    fontSize: 13,
    minHeight: 42,
    paddingRight: 22,
  },
  notesEditIcon: {
    position: 'absolute',
    right: 8,
    bottom: 8,
  },
  policyCallout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: 12,
    padding: 12,
  },
  policyTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  policyBody: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 16,
  },
  summaryConfirmCard: {
    backgroundColor: COLORS.surfaceContainerHigh,
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  summaryConfirmTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryMiniLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.onSurfaceVariant,
  },
  summarySlotValue: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 2,
  },
  summaryPriceBig: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
  },
  paymentNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentNoteLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  paymentDueText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  paymentMethodsText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.6,
  },
  confirmBtn: {
    height: 52,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  confirmBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  modalSheet: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 16,
    padding: 20,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalSheetTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  modalCloseCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceContainerLow,
  },
  pickerRowActive: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  pickerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  pickerName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  pickerRole: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  reviewSummaryBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  reviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewKey: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  reviewVal: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
});
