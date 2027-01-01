import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/obsidianTheme';
import { useMobile } from '../context/MobileContext';

export default function AppointmentsScreen() {
  const {
    appointments,
    upcomingDays,
    userProfile,
    cancelUpcomingAppointment,
    rescheduleUpcomingAppointment,
    syncAppointmentCalendar,
    quickBookBarber,
    setActiveTab,
    showToast,
  } = useMobile();

  const dynamicRescheduleSlots = (upcomingDays || [])
    .filter((d) => !d.closed)
    .slice(0, 4)
    .map((d, idx) => {
      const times = ['11:15 AM', '02:00 PM', '04:15 PM', '01:00 PM'];
      const timeLabel = times[idx % times.length];
      return {
        label: `${d.fullLabel} • ${timeLabel}`,
        dateKey: d.dateKey,
        timeLabel,
      };
    });

  const [tabKey, setTabKey] = useState('upcoming'); // 'upcoming' | 'past' | 'cancelled'
  const [cancelTarget, setCancelTarget] = useState(null);
  const [detailsTarget, setDetailsTarget] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [receiptTarget, setReceiptTarget] = useState(null);

  return (
    <View style={styles.wrapper}>
      {/* Sticky Segmented Tabs */}
      <View style={styles.tabsHeaderContainer}>
        <View style={styles.tabsBar}>
          <TouchableOpacity
            style={[
              styles.tabBtn,
              tabKey === 'upcoming' && styles.tabBtnActive,
            ]}
            onPress={() => setTabKey('upcoming')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabBtnText,
                tabKey === 'upcoming' && styles.tabBtnTextActive,
              ]}
            >
              Upcoming
            </Text>
            <View
              style={[
                styles.tabCountCircle,
                tabKey === 'upcoming' && styles.tabCountCircleActive,
              ]}
            >
              <Text
                style={[
                  styles.tabCountText,
                  tabKey === 'upcoming' && styles.tabCountTextActive,
                ]}
              >
                {appointments.upcoming.length}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, tabKey === 'past' && styles.tabBtnActive]}
            onPress={() => setTabKey('past')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabBtnText,
                tabKey === 'past' && styles.tabBtnTextActive,
              ]}
            >
              Past
            </Text>
            <View
              style={[
                styles.tabCountCircle,
                tabKey === 'past' && styles.tabCountCircleActive,
              ]}
            >
              <Text
                style={[
                  styles.tabCountText,
                  tabKey === 'past' && styles.tabCountTextActive,
                ]}
              >
                {appointments.past.length}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabBtn,
              tabKey === 'cancelled' && styles.tabBtnActive,
            ]}
            onPress={() => setTabKey('cancelled')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabBtnText,
                tabKey === 'cancelled' && styles.tabBtnTextActive,
              ]}
            >
              Cancelled
            </Text>
            <View
              style={[
                styles.tabCountCircle,
                tabKey === 'cancelled' && styles.tabCountCircleActive,
              ]}
            >
              <Text
                style={[
                  styles.tabCountText,
                  tabKey === 'cancelled' && styles.tabCountTextActive,
                ]}
              >
                {appointments.cancelled.length}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* UPCOMING VIEW */}
        {tabKey === 'upcoming' && (
          <View style={styles.viewStack}>
            {appointments.upcoming.length === 0 ? (
              <View style={styles.cleanSlateCard}>
                <View style={styles.cleanSlateIconCircle}>
                  <MaterialIcons
                    name="event-available"
                    size={24}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.cleanSlateTitle}>
                  No Upcoming Reservations
                </Text>
                <Text style={styles.cleanSlateBody}>
                  Your schedule is open. Tap below to reserve your preferred
                  master barber and chair time.
                </Text>
              </View>
            ) : (
              appointments.upcoming.map((item) => (
              <View key={item.id} style={styles.apptCard}>
                {/* Header row: Timing badge & Status */}
                <View style={styles.cardHeaderRow}>
                  <View
                    style={[
                      styles.timingPill,
                      item.isPrimaryTiming
                        ? styles.timingPillPrimary
                        : styles.timingPillNeutral,
                    ]}
                  >
                    <MaterialIcons
                      name={item.timingIcon || 'schedule'}
                      size={15}
                      color={
                        item.isPrimaryTiming
                          ? COLORS.primary
                          : COLORS.onSurfaceVariant
                      }
                    />
                    <Text
                      style={[
                        styles.timingPillText,
                        item.isPrimaryTiming
                          ? { color: COLORS.primary }
                          : { color: COLORS.onSurfaceVariant },
                      ]}
                    >
                      {item.timingBadge.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.confirmedStatusPill}>
                    <View style={styles.emeraldDot} />
                    <Text style={styles.confirmedStatusText}>
                      {item.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Barber & Service Core Detail */}
                <View style={styles.barberRow}>
                  <View style={styles.avatarWrap}>
                    <Image
                      source={{ uri: item.avatar }}
                      style={styles.barberAvatar}
                    />
                    <View style={styles.verifiedBadgeMini}>
                      <MaterialIcons
                        name="verified"
                        size={12}
                        color={COLORS.primary}
                      />
                    </View>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.barberRoleCaps}>
                      {item.barberRole.toUpperCase()}
                    </Text>
                    <Text style={styles.barberNameTitle}>
                      {item.barberName}
                    </Text>
                    <Text style={styles.serviceSubtitle}>
                      {item.serviceTitle}
                    </Text>
                  </View>
                </View>

                {/* Detail Chips / Spec Sheet */}
                <View style={styles.specSheet}>
                  <View style={styles.specItemRow}>
                    <MaterialIcons
                      name="event"
                      size={19}
                      color={COLORS.primary}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.specPrimaryText}>
                        {item.dateTimeText}
                      </Text>
                      <Text style={styles.specSecondaryText}>
                        {item.durationText}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.specItemRow}>
                    <MaterialIcons
                      name="location-on"
                      size={19}
                      color={COLORS.primary}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.specPrimaryText}>
                        {item.locationTitle}
                      </Text>
                      <Text style={styles.specSecondaryText}>
                        {item.locationSub}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.specPriceRow}>
                    <View style={styles.specPaymentLeft}>
                      <MaterialIcons
                        name="payments"
                        size={17}
                        color={COLORS.onSurfaceVariant}
                      />
                      <Text style={styles.specSecondaryText}>
                        {item.primaryCard ? 'Payment' : 'Total Estimated'}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.specPriceText}>{item.price}</Text>
                      {item.primaryCard && (
                        <Text style={styles.payInStudioText}>
                          Pay in Studio
                        </Text>
                      )}
                    </View>
                  </View>
                </View>

                {/* Quick Action: Calendar Sync (on primary card) */}
                {item.primaryCard && (
                  <TouchableOpacity
                    style={styles.calendarSyncBtn}
                    activeOpacity={0.8}
                    onPress={() => syncAppointmentCalendar(item.id)}
                  >
                    <MaterialIcons
                      name={item.calendarSynced ? 'check-circle' : 'event-available'}
                      size={18}
                      color={COLORS.primary}
                    />
                    <Text style={styles.calendarSyncBtnText}>
                      {item.calendarSynced
                        ? 'Synced to Calendar'
                        : 'Add to Apple / Google Calendar'}
                    </Text>
                  </TouchableOpacity>
                )}

                {/* Action Button Cluster */}
                <View style={styles.actionGrid}>
                  <TouchableOpacity
                    style={styles.rescheduleBtn}
                    activeOpacity={0.85}
                    onPress={() => setRescheduleTarget(item)}
                  >
                    <Text style={styles.rescheduleBtnText}>Reschedule</Text>
                  </TouchableOpacity>

                  {item.primaryCard ? (
                    <TouchableOpacity
                      style={styles.cancelBtn}
                      activeOpacity={0.85}
                      onPress={() => setCancelTarget(item)}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.viewDetailsBtn}
                      activeOpacity={0.85}
                      onPress={() => setDetailsTarget(item)}
                    >
                      <Text style={styles.viewDetailsBtnText}>
                        View Details
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>

                {item.primaryCard && (
                  <View style={styles.policyFootnote}>
                    <MaterialIcons
                      name="info"
                      size={14}
                      color={COLORS.primary}
                    />
                    <Text style={styles.policyFootnoteText}>
                      Free cancellation up to 2 hours before start
                    </Text>
                  </View>
                )}
              </View>
            ))
            )}

            {/* Studio Experience Perk Banner */}
            <View style={styles.perkBanner}>
              <View style={styles.perkIconCircle}>
                <MaterialIcons
                  name="local-cafe"
                  size={20}
                  color={COLORS.primary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.perkTitle}>
                  Complimentary Craft Lounge
                </Text>
                <Text style={styles.perkBody}>
                  Espresso bar &amp; single-malt whiskey service open 15 min
                  prior to your session.
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* PAST VIEW */}
        {tabKey === 'past' && (
          <View style={styles.viewStack}>
            {appointments.past.length === 0 ? (
              <View style={styles.cleanSlateCard}>
                <View style={styles.cleanSlateIconCircle}>
                  <MaterialIcons
                    name="history"
                    size={24}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.cleanSlateTitle}>No Completed Visits Yet</Text>
                <Text style={styles.cleanSlateBody}>
                  Your past studio cuts, settlement receipts, and one-tap rebook
                  history will appear here after your first completed visit.
                </Text>
              </View>
            ) : (
              appointments.past.map((item) => (
              <View key={item.id} style={styles.apptCard}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.pastDateText}>{item.dateText}</Text>
                  <View style={styles.fulfilledPill}>
                    <Text style={styles.fulfilledPillText}>
                      {item.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.pastInfoRow}>
                  <Image
                    source={{ uri: item.avatar }}
                    style={styles.pastAvatar}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.pastServiceTitle}>
                      {item.serviceTitle}
                    </Text>
                    <Text style={styles.pastBarberPrice}>
                      {item.barberName} • {item.price}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionGrid}>
                  <TouchableOpacity
                    style={styles.bookAgainBtn}
                    onPress={() => quickBookBarber(item.barberId)}
                  >
                    <Text style={styles.bookAgainBtnText}>Book Again</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.viewReceiptBtn}
                    onPress={() => setReceiptTarget(item)}
                  >
                    <Text style={styles.viewReceiptBtnText}>View Receipt</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
            )}
          </View>
        )}

        {/* CANCELLED VIEW */}
        {tabKey === 'cancelled' && (
          <View style={styles.viewStack}>
            {appointments.cancelled.map((item) => (
              <View key={item.id} style={styles.apptCard}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.pastDateText}>{item.dateText}</Text>
                  <View style={styles.cancelledPill}>
                    <Text style={styles.cancelledPillText}>
                      {item.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.pastInfoRow}>
                  <View style={styles.cancelledIconCircle}>
                    <MaterialIcons
                      name="content-cut"
                      size={20}
                      color={COLORS.onSurfaceVariant}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.pastServiceTitle}>
                      {item.serviceTitle}
                    </Text>
                    <Text style={styles.pastBarberPrice}>
                      {item.barberName} • {item.feeNote}
                    </Text>
                  </View>
                </View>

                <Text style={styles.cancelledPolicyNote}>
                  {item.policyNote}
                </Text>
              </View>
            ))}

            {/* Clean Slate Assurance Card */}
            <View style={styles.cleanSlateCard}>
              <View style={styles.cleanSlateIconCircle}>
                <MaterialIcons
                  name="verified-user"
                  size={24}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.cleanSlateTitle}>Clean Slate</Text>
              <Text style={styles.cleanSlateBody}>
                {appointments.cancelled.length === 0
                  ? `No appointments have been cancelled. Your punctual attendance score remains at ${userProfile.attendanceScore}%.`
                  : `Your punctual attendance score remains at ${userProfile.attendanceScore}%.`}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* FLOATING CTA: BOOK NEW APPOINTMENT */}
      <View style={styles.floatingCtaWrap}>
        <TouchableOpacity
          style={styles.floatingBookCta}
          activeOpacity={0.9}
          onPress={() => setActiveTab('book-appointment')}
        >
          <MaterialIcons
            name="add"
            size={22}
            color={COLORS.onPrimaryFixed}
          />
          <Text style={styles.floatingBookCtaText}>
            Book New Appointment
          </Text>
        </TouchableOpacity>
      </View>

      {/* MODAL 1: CANCELLATION DIALOG */}
      <Modal
        visible={!!cancelTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setCancelTarget(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalTopRow}>
              <View style={styles.errorIconCircle}>
                <MaterialIcons
                  name="event-busy"
                  size={22}
                  color={COLORS.error}
                />
              </View>
              <TouchableOpacity
                style={styles.closeIconCircle}
                onPress={() => setCancelTarget(null)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <View>
              <Text style={styles.modalHeadline}>Cancel Session?</Text>
              <Text style={styles.modalSubtext}>
                Are you sure you want to cancel your session with{' '}
                <Text style={{ color: COLORS.onSurface, fontWeight: '600' }}>
                  {cancelTarget?.barberName}
                </Text>
                ?
              </Text>
            </View>

            <View style={styles.guaranteeBox}>
              <MaterialIcons
                name="verified-user"
                size={20}
                color={COLORS.primary}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.guaranteeTitle}>
                  Free cancellation window active
                </Text>
                <Text style={styles.guaranteeBody}>
                  Since this is more than 2 hours prior to start, no
                  cancellation fees will be charged.
                </Text>
              </View>
            </View>

            <View style={{ gap: 8 }}>
              <TouchableOpacity
                style={styles.confirmCancelBtn}
                onPress={() => {
                  const id = cancelTarget.id;
                  setCancelTarget(null);
                  cancelUpcomingAppointment(id);
                }}
              >
                <Text style={styles.confirmCancelBtnText}>
                  Confirm Cancellation
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.keepApptBtn}
                onPress={() => setCancelTarget(null)}
              >
                <Text style={styles.keepApptBtnText}>Keep Appointment</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL 2: APPOINTMENT DETAILS */}
      <Modal
        visible={!!detailsTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setDetailsTarget(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalTopRow}>
              <Text style={styles.barberRoleCaps}>APPOINTMENT SUMMARY</Text>
              <TouchableOpacity
                style={styles.closeIconCircle}
                onPress={() => setDetailsTarget(null)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <View>
              <Text style={styles.modalHeadline}>
                {detailsTarget?.serviceTitle}
              </Text>
              <Text style={styles.modalSubtext}>
                {detailsTarget?.barberName} • {detailsTarget?.barberRole}
              </Text>
            </View>

            <View style={styles.detailsSummaryBox}>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Scheduled Slot</Text>
                <Text style={styles.detailsVal}>
                  {detailsTarget?.dateTimeText}
                </Text>
              </View>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Studio Location</Text>
                <Text style={styles.detailsVal}>Studio 4B (Main Hall)</Text>
              </View>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Total Balance</Text>
                <Text
                  style={[
                    styles.detailsVal,
                    { color: COLORS.primary, fontSize: 17 },
                  ]}
                >
                  {detailsTarget?.price}
                </Text>
              </View>
            </View>

            <View style={{ gap: 8 }}>
              <Text style={styles.amenitiesLabel}>INCLUDED AMENITIES</Text>
              <View style={styles.amenitiesRow}>
                <View style={styles.amenityChip}>
                  <Text style={styles.amenityChipText}>Cold Brew on Tap</Text>
                </View>
                <View style={styles.amenityChip}>
                  <Text style={styles.amenityChipText}>Aromatherapy Towel</Text>
                </View>
                <View style={styles.amenityChip}>
                  <Text style={styles.amenityChipText}>
                    Neck Clean &amp; Shave
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.doneModalBtn}
              onPress={() => setDetailsTarget(null)}
            >
              <Text style={styles.doneModalBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL 3: RESCHEDULE PICKER */}
      <Modal
        visible={!!rescheduleTarget}
        transparent
        animationType="slide"
        onRequestClose={() => setRescheduleTarget(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalTopRow}>
              <Text style={styles.barberRoleCaps}>QUICK RESCHEDULE</Text>
              <TouchableOpacity
                style={styles.closeIconCircle}
                onPress={() => setRescheduleTarget(null)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalHeadline}>
              Select New Slot with {rescheduleTarget?.barberName}
            </Text>

            <View style={{ gap: 8 }}>
              {dynamicRescheduleSlots.map((opt) => (
                <TouchableOpacity
                  key={opt.label}
                  style={styles.rescheduleOptionBtn}
                  onPress={() => {
                    const id = rescheduleTarget.id;
                    setRescheduleTarget(null);
                    rescheduleUpcomingAppointment(
                      id,
                      opt.label,
                      opt.dateKey,
                      opt.timeLabel
                    );
                  }}
                >
                  <MaterialIcons
                    name="event"
                    size={18}
                    color={COLORS.primary}
                  />
                  <Text style={styles.rescheduleOptionText}>{opt.label}</Text>
                  <MaterialIcons
                    name="chevron-right"
                    size={18}
                    color={COLORS.onSurfaceVariant}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL 4: PAST RECEIPT */}
      <Modal
        visible={!!receiptTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setReceiptTarget(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalTopRow}>
              <Text style={styles.barberRoleCaps}>
                STUDIO SETTLEMENT RECEIPT
              </Text>
              <TouchableOpacity
                style={styles.closeIconCircle}
                onPress={() => setReceiptTarget(null)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalHeadline}>
              {receiptTarget?.serviceTitle}
            </Text>
            <View style={styles.detailsSummaryBox}>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Master Barber</Text>
                <Text style={styles.detailsVal}>
                  {receiptTarget?.barberName}
                </Text>
              </View>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Date Completed</Text>
                <Text style={styles.detailsVal}>{receiptTarget?.dateText}</Text>
              </View>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Payment Method</Text>
                <Text style={styles.detailsVal}>
                  {receiptTarget?.paymentMethod || 'Pay in Studio'}
                </Text>
              </View>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsKey}>Total Settled</Text>
                <Text style={[styles.detailsVal, { color: COLORS.primary }]}>
                  {receiptTarget?.price}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.doneModalBtn}
              onPress={() => setReceiptTarget(null)}
            >
              <Text style={styles.doneModalBtnText}>Close Receipt</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  tabsHeaderContainer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: COLORS.surface,
  },
  tabsBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceContainerLow,
    padding: 4,
    borderRadius: 12,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabBtnActive: {
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  tabBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  tabBtnTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  tabCountCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabCountCircleActive: {
    backgroundColor: 'rgba(236, 191, 132, 0.2)',
  },
  tabCountText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  tabCountTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 160,
  },
  viewStack: {
    gap: 16,
  },
  apptCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  timingPillPrimary: {
    backgroundColor: 'rgba(236, 191, 132, 0.12)',
  },
  timingPillNeutral: {
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  timingPillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  confirmedStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: COLORS.emeraldBg,
  },
  emeraldDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.emeraldText,
  },
  confirmedStatusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: COLORS.emeraldText,
  },
  barberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrap: {
    position: 'relative',
  },
  barberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  verifiedBadgeMini: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barberRoleCaps: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  barberNameTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 2,
  },
  serviceSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  specSheet: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 10,
    padding: 12,
    gap: 10,
  },
  specItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  specPrimaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  specSecondaryText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  specPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  specPaymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  specPriceText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  payInStudioText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  calendarSyncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  calendarSyncBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  rescheduleBtn: {
    flex: 1,
    height: 46,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rescheduleBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  cancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.error,
  },
  viewDetailsBtn: {
    flex: 1,
    height: 46,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewDetailsBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  policyFootnote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  policyFootnoteText: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  perkBanner: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  perkIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(236, 191, 132, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  perkTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  perkBody: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 17,
  },
  pastDateText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  fulfilledPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  fulfilledPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  pastInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pastAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  pastServiceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  pastBarberPrice: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  bookAgainBtn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookAgainBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  viewReceiptBtn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewReceiptBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  cancelledPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 180, 171, 0.15)',
  },
  cancelledPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.error,
  },
  cancelledIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelledPolicyNote: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  cleanSlateCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  cleanSlateIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cleanSlateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginBottom: 4,
  },
  cleanSlateBody: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 19,
  },
  floatingCtaWrap: {
    position: 'absolute',
    bottom: 82,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  floatingBookCta: {
    height: 52,
    paddingHorizontal: 22,
    borderRadius: 999,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  floatingBookCtaText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.82)',
    justifyContent: 'center',
    padding: 18,
  },
  modalCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 16,
    padding: 20,
    gap: 14,
  },
  modalTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  errorIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 180, 171, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalHeadline: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  modalSubtext: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
    lineHeight: 19,
  },
  guaranteeBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  guaranteeTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  guaranteeBody: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 16,
  },
  confirmCancelBtn: {
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmCancelBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onError,
  },
  keepApptBtn: {
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keepApptBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  detailsSummaryBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailsKey: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
  },
  detailsVal: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  amenitiesLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.onSurfaceVariant,
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  amenityChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  amenityChipText: {
    fontSize: 11,
    color: COLORS.onSurface,
  },
  doneModalBtn: {
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  doneModalBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  rescheduleOptionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceContainerLow,
  },
  rescheduleOptionText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
});
