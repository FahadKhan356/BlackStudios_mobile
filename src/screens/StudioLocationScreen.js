import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Linking,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { GoldButton, ScreenSubHeader } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

export default function StudioLocationScreen() {
  const { goBack, setActiveTab, studioInfo, showToast } = useMobile();
  const loungeItems = studioInfo?.loungeMenu || [];
  const hoursList = studioInfo?.weeklyHours || [];
  const studioName = studioInfo?.name || 'BlackLine Studios Flagship';
  const fullAddress = studioInfo
    ? `${studioInfo.address} • ${studioInfo.city}, ${studioInfo.state} ${studioInfo.zip}`
    : '1214 Babcock Rd, Studio 4B • San Antonio, TX 78201';
  const studioPhone = studioInfo?.phone || '(210) 555-0198';
  const phoneDigits = studioPhone.replace(/[^0-9]/g, '');

  const openMaps = () => {
    Linking.openURL(
      `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`
    ).catch(() => showToast('Opening directions in Maps', 'near-me'));
  };

  const callStudio = () => {
    Linking.openURL(`tel:${phoneDigits}`).catch(() =>
      showToast(`Dialing ${studioPhone}`, 'call')
    );
  };

  const smsConcierge = () => {
    Linking.openURL(`sms:${phoneDigits}`).catch(() =>
      showToast('Opening SMS to BlackLine Concierge Desk', 'sms')
    );
  };

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="SAN ANTONIO FLAGSHIP"
        title="Studio & Concierge"
        onBack={goBack}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Map Hero Card */}
        <View style={styles.heroCard}>
          <TouchableOpacity activeOpacity={0.9} onPress={openMaps}>
            <ImageBackground
              source={{ uri: MOBILE_ASSETS.mapPreview }}
              style={styles.mapHero}
              imageStyle={{ borderRadius: RADIUS.md }}
            >
              <View style={styles.mapOverlay}>
                <View style={styles.openPill}>
                  <View style={styles.openDot} />
                  <Text style={styles.openPillText}>OPEN NOW</Text>
                </View>

                <View style={styles.distancePill}>
                  <MaterialIcons
                    name="near-me"
                    size={14}
                    color={COLORS.primary}
                  />
                  <Text style={styles.distanceText}>
                    4.2 miles away • 12 mins drive
                  </Text>
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <View style={styles.addressBlock}>
            <Text style={styles.studioName}>{studioName}</Text>
            <Text style={styles.studioAddr}>{fullAddress}</Text>
          </View>

          {/* Action Trio */}
          <View style={styles.actionTrio}>
            <TouchableOpacity
              style={styles.trioBtn}
              activeOpacity={0.85}
              onPress={openMaps}
            >
              <MaterialIcons
                name="directions"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.trioLabel}>Directions</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.trioBtn}
              activeOpacity={0.85}
              onPress={callStudio}
            >
              <MaterialIcons name="call" size={20} color={COLORS.primary} />
              <Text style={styles.trioLabel}>Call Desk</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.trioBtn}
              activeOpacity={0.85}
              onPress={smsConcierge}
            >
              <MaterialIcons name="sms" size={20} color={COLORS.primary} />
              <Text style={styles.trioLabel}>Concierge</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Complimentary Craft Lounge Menu */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Complimentary Craft Lounge</Text>
            <Text style={styles.sectionKicker}>INCLUDED WITH VISIT</Text>
          </View>

          <View style={{ gap: 10 }}>
            {loungeItems.map((drink) => (
              <View key={drink.id} style={styles.drinkCard}>
                <View style={styles.drinkIconBox}>
                  <MaterialIcons
                    name={drink.icon}
                    size={20}
                    color={COLORS.primary}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.drinkName}>{drink.name}</Text>
                  <Text style={styles.drinkDetail}>{drink.detail}</Text>
                </View>
                <View style={styles.compBadge}>
                  <Text style={styles.compBadgeText}>FREE</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Weekly Hours Schedule */}
        <View style={styles.hoursCard}>
          <View style={styles.hoursHeader}>
            <MaterialIcons name="schedule" size={18} color={COLORS.primary} />
            <Text style={styles.hoursHeaderTitle}>Flagship Hours</Text>
          </View>

          <View style={{ gap: 9 }}>
            {hoursList.map((row) => (
              <View
                key={row.day}
                style={[styles.hourRow, row.isToday && styles.hourRowToday]}
              >
                <Text
                  style={[
                    styles.hourDay,
                    row.isToday && { color: COLORS.primary, fontWeight: '700' },
                  ]}
                >
                  {row.day}
                  {row.isToday ? ' (Today)' : ''}
                </Text>
                <Text
                  style={[
                    styles.hourVal,
                    row.isToday && { color: COLORS.primary, fontWeight: '700' },
                  ]}
                >
                  {row.hours}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Arrival & Parking Guide */}
        <View style={styles.arrivalCard}>
          <Text style={styles.arrivalKicker}>ARRIVAL &amp; PARKING</Text>
          <View style={styles.arrivalItem}>
            <MaterialIcons
              name="local-parking"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.arrivalText}>
              Complimentary reserved patron parking directly behind Building B.
            </Text>
          </View>
          <View style={styles.arrivalItem}>
            <MaterialIcons name="key" size={18} color={COLORS.primary} />
            <Text style={styles.arrivalText}>
              Private entry at Studio 4B — scan your Express QR Pass at the
              lounge podium.
            </Text>
          </View>
        </View>

        <GoldButton
          label="Reserve Chair at Flagship"
          icon="event-available"
          onPress={() => setActiveTab('book-appointment')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 90,
    gap: 20,
  },
  heroCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 14,
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  mapHero: {
    height: 175,
    justifyContent: 'space-between',
  },
  mapOverlay: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(14, 14, 14, 0.34)',
    borderRadius: RADIUS.md,
  },
  openPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.emeraldBg,
  },
  openDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.emeraldText,
  },
  openPillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.emeraldText,
  },
  distancePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(19, 19, 19, 0.88)',
  },
  distanceText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  addressBlock: {
    gap: 3,
  },
  studioName: {
    ...TYPOGRAPHY.headlineSm,
    color: COLORS.onSurface,
  },
  studioAddr: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  actionTrio: {
    flexDirection: 'row',
    gap: 8,
  },
  trioBtn: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerHigh,
    borderRadius: RADIUS.md,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  trioLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  sectionBlock: {
    gap: 10,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    ...TYPOGRAPHY.headlineSm,
    color: COLORS.onSurface,
  },
  sectionKicker: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  drinkCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  drinkIconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.brassSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drinkName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  drinkDetail: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  compBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  compBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  hoursCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 12,
  },
  hoursHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hoursHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: RADIUS.xs,
  },
  hourRowToday: {
    backgroundColor: COLORS.brassSubtle,
  },
  hourDay: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
  },
  hourVal: {
    fontSize: 13,
    color: COLORS.onSurface,
  },
  arrivalCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 10,
  },
  arrivalKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  arrivalItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  arrivalText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    lineHeight: 18,
  },
});
