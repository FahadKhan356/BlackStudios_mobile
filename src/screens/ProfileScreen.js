import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { useMobile } from '../context/MobileContext';

export default function ProfileScreen() {
  const { setQrPassModalOpen, setActiveTab, showToast } = useMobile();

  const [smsAlerts, setSmsAlerts] = useState(true);
  const [calendarSync, setCalendarSync] = useState(true);
  const [beveragePref, setBeveragePref] = useState('Single-Malt / Espresso');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* VIP Member Card */}
      <View style={styles.memberCard}>
        <View style={styles.memberTopRow}>
          <View style={styles.memberIdentity}>
            <Image
              source={{ uri: MOBILE_ASSETS.profileAvatar }}
              style={styles.avatar}
            />
            <View>
              <View style={styles.tierPill}>
                <MaterialIcons
                  name="verified"
                  size={13}
                  color={COLORS.primary}
                />
                <Text style={styles.tierPillText}>TIER I • FOUNDING VIP</Text>
              </View>
              <Text style={styles.memberName}>Marcus Johnson</Text>
              <Text style={styles.memberPhone}>
                (210) 555-8291 • Member since 2023
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>VISITS</Text>
            <Text style={styles.statValue}>14 Cuts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>ATTENDANCE</Text>
            <Text style={[styles.statValue, { color: COLORS.primary }]}>
              98%
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>PRIMARY</Text>
            <Text style={styles.statValue}>Mateo C.</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.qrPassBtn}
          activeOpacity={0.85}
          onPress={() => setQrPassModalOpen(true)}
        >
          <MaterialIcons
            name="qr-code-2"
            size={20}
            color={COLORS.onPrimaryFixed}
          />
          <Text style={styles.qrPassBtnText}>
            Open Studio Express Check-In Pass
          </Text>
        </TouchableOpacity>
      </View>

      {/* Personal Barber Formula Card */}
      <View style={styles.formulaCard}>
        <View style={styles.formulaHeader}>
          <MaterialIcons name="edit-note" size={20} color={COLORS.primary} />
          <Text style={styles.formulaLabel}>
            SAVED BARBER FORMULA • MATEO CRUZ
          </Text>
        </View>
        <Text style={styles.formulaBody}>
          #1.5 low drop skin fade on sides, textured scissor crop on top with
          natural crown weight. Straight-razor cheekbone beard sculpt &amp; warm
          eucalyptus towel finish.
        </Text>
      </View>

      {/* Preferences & Perks */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionHeaderLabel}>HOSPITALITY &amp; ALERTS</Text>

        <View style={styles.prefRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>SMS &amp; Chair Ready Alerts</Text>
            <Text style={styles.prefSub}>
              1-hour reminder and live lounge notifications
            </Text>
          </View>
          <Switch
            value={smsAlerts}
            onValueChange={(v) => {
              setSmsAlerts(v);
              showToast('SMS alert preference updated');
            }}
            trackColor={{ false: '#353534', true: COLORS.primaryContainer }}
            thumbColor={COLORS.onSurface}
          />
        </View>

        <View style={styles.prefRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Auto Calendar Sync</Text>
            <Text style={styles.prefSub}>
              Add confirmed visits to Apple &amp; Google Calendar
            </Text>
          </View>
          <Switch
            value={calendarSync}
            onValueChange={(v) => {
              setCalendarSync(v);
              showToast('Calendar sync preference updated');
            }}
            trackColor={{ false: '#353534', true: COLORS.primaryContainer }}
            thumbColor={COLORS.onSurface}
          />
        </View>

        <TouchableOpacity
          style={styles.prefRow}
          onPress={() => {
            const next =
              beveragePref === 'Single-Malt / Espresso'
                ? 'Cold Brew on Tap'
                : 'Single-Malt / Espresso';
            setBeveragePref(next);
            showToast(`Lounge drink set to: ${next}`);
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Complimentary Craft Lounge</Text>
            <Text style={styles.prefSub}>Pre-session beverage selection</Text>
          </View>
          <Text style={styles.beverageValue}>{beveragePref}</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickLinksGrid}>
        <TouchableOpacity
          style={styles.quickLinkCard}
          onPress={() => setActiveTab('book-appointment')}
        >
          <MaterialIcons
            name="calendar-today"
            size={20}
            color={COLORS.primary}
          />
          <Text style={styles.quickLinkTitle}>Reserve Chair</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickLinkCard}
          onPress={() => setActiveTab('appointments')}
        >
          <MaterialIcons name="history" size={20} color={COLORS.primary} />
          <Text style={styles.quickLinkTitle}>Visit Ledger</Text>
        </TouchableOpacity>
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
    paddingTop: 12,
    paddingBottom: 120,
    gap: 18,
  },
  memberCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 14,
    padding: 16,
    gap: 16,
    borderWidth: 1,
    borderColor: 'rgba(197, 155, 99, 0.35)',
  },
  memberTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  memberIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  tierPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  tierPillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  memberName: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  memberPhone: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.onSurfaceVariant,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.onSurface,
    marginTop: 3,
  },
  qrPassBtn: {
    height: 46,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  qrPassBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  formulaCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  formulaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  formulaLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  formulaBody: {
    fontSize: 13,
    color: COLORS.onSurface,
    lineHeight: 19,
  },
  sectionCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  sectionHeaderLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  prefTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  prefSub: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  beverageValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  quickLinksGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  quickLinkCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  quickLinkTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
});
