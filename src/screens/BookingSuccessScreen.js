import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { ObsidianDivider } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

export default function BookingSuccessScreen({ booking: bookingProp }) {
  const {
    lastBooking,
    currentBarber,
    barbers,
    studioInfo,
    effectiveServices,
    totalPrice,
    totalDuration,
    selectedDateObj,
    selectedTimeSlot,
    userProfile,
    setActiveTab,
    setQrPassModalOpen,
    syncAppointmentCalendar,
    showToast,
  } = useMobile();

  const [addedToCalendar, setAddedToCalendar] = useState(false);
  const pulseAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.12,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.95,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const activeBooking = bookingProp || lastBooking;
  const barber =
    barbers.find((b) => b.id === activeBooking?.barberId) || currentBarber;

  const refCode = activeBooking?.refCode || '';
  const serviceTitle =
    activeBooking?.serviceTitle ||
    effectiveServices.map((s) => s.name).join(' + ');
  const durationLabel = activeBooking?.durationText || `${totalDuration} mins`;
  const priceLabel = activeBooking?.price || `$${totalPrice.toFixed(2)}`;
  const dateTimeLabel =
    activeBooking?.dateTimeText ||
    `${selectedDateObj.fullLabel} • ${selectedTimeSlot}`;

  const handleCalendarToggle = async () => {
    if (!addedToCalendar) {
      setAddedToCalendar(true);
      await syncAppointmentCalendar(activeBooking?.id);
    } else {
      showToast('Already synced to your device calendar', 'check-circle');
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Confirmation Badge */}
      <View style={styles.heroSection}>
        <View style={styles.badgeWrap}>
          <Animated.View
            style={[styles.glowHalo, { transform: [{ scale: pulseAnim }] }]}
          />
          <View style={styles.checkCircle}>
            <MaterialIcons
              name="check"
              size={34}
              color={COLORS.onPrimaryFixed}
            />
          </View>
        </View>

        <Text style={styles.headline}>Appointment Confirmed</Text>
        <Text style={styles.subtitle}>
          Your chair is reserved. Confirmation saved to{' '}
          <Text style={styles.phoneHighlight}>
            {userProfile.phone || userProfile.email || 'your VIP profile'}
          </Text>
          .
        </Text>

        <View style={styles.refPill}>
          <MaterialIcons
            name="confirmation-number"
            size={14}
            color={COLORS.primary}
          />
          <Text style={styles.refPillText}>REF {refCode}</Text>
        </View>
      </View>

      {/* Reservation Spec Card */}
      <View style={styles.specCard}>
        {/* Service */}
        <View style={styles.specRowBetween}>
          <View style={styles.specRowLeft}>
            <View style={styles.iconBox}>
              <MaterialIcons
                name="content-cut"
                size={20}
                color={COLORS.primary}
              />
            </View>
            <View style={styles.specTextCol}>
              <Text style={styles.specLabel}>SERVICE</Text>
              <Text style={styles.specValue} numberOfLines={2}>
                {serviceTitle}
              </Text>
              <Text style={styles.specSub}>{durationLabel}</Text>
            </View>
          </View>
          <Text style={styles.priceText}>{priceLabel}</Text>
        </View>

        <ObsidianDivider />

        {/* Barber */}
        <View style={styles.specRowBetween}>
          <View style={styles.specRowLeft}>
            <Image
              source={{ uri: barber.bookingAvatar || barber.avatar }}
              style={styles.barberAvatar}
            />
            <View style={styles.specTextCol}>
              <Text style={styles.specLabel}>BARBER</Text>
              <Text style={styles.specValue}>{barber.name}</Text>
              <Text style={styles.specSub}>{barber.craftTitle}</Text>
            </View>
          </View>
          <View style={styles.ratingPill}>
            <Text style={styles.ratingText}>{barber.rating}</Text>
            <MaterialIcons name="star" size={14} color={COLORS.primary} />
          </View>
        </View>

        <ObsidianDivider />

        {/* Date & Time */}
        <View style={styles.specRowLeft}>
          <View style={styles.iconBox}>
            <MaterialIcons
              name="calendar-today"
              size={19}
              color={COLORS.primary}
            />
          </View>
          <View style={styles.specTextCol}>
            <Text style={styles.specLabel}>DATE &amp; TIME</Text>
            <Text style={styles.specValue}>{dateTimeLabel}</Text>
          </View>
        </View>

        <ObsidianDivider />

        {/* Location */}
        <View style={styles.specRowLeft}>
          <View style={styles.iconBox}>
            <MaterialIcons
              name="location-on"
              size={20}
              color={COLORS.primary}
            />
          </View>
          <View style={styles.specTextCol}>
            <Text style={styles.specLabel}>LOCATION</Text>
            <Text style={styles.specValue}>
              {studioInfo?.name || 'BlackLine Studios Flagship'}
            </Text>
            <Text style={styles.specSub}>
              {studioInfo
                ? `${studioInfo.address}, ${studioInfo.city}, ${studioInfo.state} ${studioInfo.zip}`
                : '1214 Babcock Rd, San Antonio, TX 78201'}
            </Text>
          </View>
        </View>

        <ObsidianDivider />

        {/* Payment */}
        <View style={styles.specRowLeft}>
          <View style={styles.iconBox}>
            <MaterialIcons name="payments" size={20} color={COLORS.primary} />
          </View>
          <View style={styles.specTextCol}>
            <Text style={styles.specLabel}>PAYMENT STATUS</Text>
            <Text style={styles.specValue}>Pay in Studio</Text>
            <Text style={styles.specSub}>Cash, Card, Apple Pay</Text>
          </View>
        </View>
      </View>

      {/* Primary Action Stack */}
      <View style={styles.actionsStack}>
        <TouchableOpacity
          style={[
            styles.calendarBtn,
            addedToCalendar && styles.calendarBtnAdded,
          ]}
          activeOpacity={0.85}
          onPress={handleCalendarToggle}
        >
          <MaterialIcons
            name={addedToCalendar ? 'check-circle' : 'event-available'}
            size={20}
            color={addedToCalendar ? COLORS.primary : COLORS.onPrimaryFixed}
          />
          <Text
            style={[
              styles.calendarBtnText,
              addedToCalendar && styles.calendarBtnTextAdded,
            ]}
          >
            {addedToCalendar ? 'Added to Calendar' : 'Add to Calendar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryActionBtn}
          activeOpacity={0.85}
          onPress={() => setActiveTab('appointments')}
        >
          <Text style={styles.secondaryActionText}>View Appointment</Text>
        </TouchableOpacity>

        <View style={styles.bottomLinksRow}>
          <TouchableOpacity
            style={styles.textLinkBtn}
            onPress={() => setQrPassModalOpen(true)}
          >
            <MaterialIcons name="qr-code-2" size={16} color={COLORS.primary} />
            <Text style={styles.textLinkLabel}>Express QR Pass</Text>
          </TouchableOpacity>

          <Text style={styles.linkDot}>•</Text>

          <TouchableOpacity
            style={styles.textLinkBtn}
            onPress={() => setActiveTab('home')}
          >
            <Text style={styles.textLinkLabel}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Complimentary Craft Lounge Card */}
      <View style={styles.loungeCard}>
        <View style={styles.loungeIconBox}>
          <MaterialIcons name="local-bar" size={20} color={COLORS.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.loungeTitle}>Complimentary Craft Lounge</Text>
          <Text style={styles.loungeBody}>
            Arrive 15 min early for espresso or single-malt whiskey service.
          </Text>
        </View>
      </View>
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
    paddingTop: 20,
    paddingBottom: 110,
    gap: 20,
  },
  heroSection: {
    alignItems: 'center',
    paddingTop: 6,
  },
  badgeWrap: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  glowHalo: {
    position: 'absolute',
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: 'rgba(236, 191, 132, 0.18)',
  },
  checkCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C59B63',
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  headline: {
    ...TYPOGRAPHY.headlineLgMobile,
    color: COLORS.onSurface,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    ...TYPOGRAPHY.bodyMd,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    maxWidth: 300,
    marginBottom: 14,
  },
  phoneHighlight: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  refPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  refPillText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: COLORS.primary,
  },
  specCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  specRowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  specRowLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  specTextCol: {
    flex: 1,
  },
  specLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.outline,
  },
  specValue: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 2,
  },
  specSub: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 1,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  actionsStack: {
    gap: 10,
  },
  calendarBtn: {
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#C59B63',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  calendarBtnAdded: {
    backgroundColor: COLORS.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
    shadowOpacity: 0,
  },
  calendarBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  calendarBtnTextAdded: {
    color: COLORS.primary,
  },
  secondaryActionBtn: {
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  bottomLinksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingTop: 4,
  },
  textLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  textLinkLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  linkDot: {
    color: COLORS.outlineVariant,
  },
  loungeCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  loungeIconBox: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.brassSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loungeTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  loungeBody: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 17,
  },
});
