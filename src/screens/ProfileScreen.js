import React from 'react';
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
import { COLORS, RADIUS } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { useMobile } from '../context/MobileContext';

export default function ProfileScreen() {
  const {
    setQrPassModalOpen,
    setActiveTab,
    setAppStage,
    signOutUser,
    navigateTo,
    userProfile,
    updateUserProfile,
    barberFormula,
    loyaltyPoints,
    savedLookIds,
    unreadCount,
    showToast,
  } = useMobile();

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
            <View style={{ flex: 1 }}>
              <View style={styles.tierPill}>
                <MaterialIcons
                  name="verified"
                  size={13}
                  color={COLORS.primary}
                />
                <Text style={styles.tierPillText}>{userProfile.tier}</Text>
              </View>
              <Text style={styles.memberName}>
                {userProfile.name || 'BlackLine Patron'}
              </Text>
              <Text style={styles.memberPhone}>
                {userProfile.phone || userProfile.email || 'VIP Account'} •
                Member since {userProfile.memberSince}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>VISITS</Text>
            <Text style={styles.statValue}>{userProfile.visitsCount} Cuts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>OBSIDIAN PTS</Text>
            <Text style={[styles.statValue, { color: COLORS.primary }]}>
              {loyaltyPoints}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>ATTENDANCE</Text>
            <Text style={styles.statValue}>{userProfile.attendanceScore}%</Text>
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

      {/* Personal Barber Formula Card (Tappable to edit) */}
      <TouchableOpacity
        style={styles.formulaCard}
        activeOpacity={0.88}
        onPress={() => navigateTo('barber-formula')}
      >
        <View style={styles.formulaHeaderRow}>
          <View style={styles.formulaHeader}>
            <MaterialIcons name="edit-note" size={20} color={COLORS.primary} />
            <Text style={styles.formulaLabel}>
              SAVED BARBER FORMULA • {barberFormula.guardSize.toUpperCase()}
            </Text>
          </View>
          <Text style={styles.editFormulaLink}>EDIT</Text>
        </View>
        <Text style={styles.formulaBody}>
          {barberFormula.notes
            ? barberFormula.notes
            : `${barberFormula.guardSize} • ${barberFormula.fadeType} • ${barberFormula.topStyle}. Tap EDIT to customize your personal cut blueprint.`}
        </Text>
      </TouchableOpacity>

      {/* Studio Hub Navigation Menu */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionHeaderLabel}>BLACKLINE VIP HUB</Text>

        <TouchableOpacity
          style={styles.menuRow}
          activeOpacity={0.85}
          onPress={() => navigateTo('loyalty')}
        >
          <View style={styles.menuIconBox}>
            <MaterialIcons
              name="workspace-premium"
              size={20}
              color={COLORS.primary}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>VIP Loyalty &amp; Rewards</Text>
            <Text style={styles.prefSub}>
              {loyaltyPoints} pts balance • Redeem studio perks
            </Text>
          </View>
          <MaterialIcons
            name="chevron-right"
            size={20}
            color={COLORS.onSurfaceVariant}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuRow}
          activeOpacity={0.85}
          onPress={() => navigateTo('barber-formula')}
        >
          <View style={styles.menuIconBox}>
            <MaterialIcons name="tune" size={20} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Barber Formula &amp; Profile</Text>
            <Text style={styles.prefSub}>
              {barberFormula.fadeType} • {barberFormula.topStyle}
            </Text>
          </View>
          <MaterialIcons
            name="chevron-right"
            size={20}
            color={COLORS.onSurfaceVariant}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuRow}
          activeOpacity={0.85}
          onPress={() => navigateTo('lookbook')}
        >
          <View style={styles.menuIconBox}>
            <MaterialIcons name="collections" size={20} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Studio Lookbook &amp; Saved Cuts</Text>
            <Text style={styles.prefSub}>
              {savedLookIds.length} saved inspiration cuts
            </Text>
          </View>
          <MaterialIcons
            name="chevron-right"
            size={20}
            color={COLORS.onSurfaceVariant}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuRow}
          activeOpacity={0.85}
          onPress={() => navigateTo('studio-location')}
        >
          <View style={styles.menuIconBox}>
            <MaterialIcons name="location-on" size={20} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Flagship Studio &amp; Concierge</Text>
            <Text style={styles.prefSub}>
              1214 Babcock Rd, Studio 4B • Lounge Menu &amp; Hours
            </Text>
          </View>
          <MaterialIcons
            name="chevron-right"
            size={20}
            color={COLORS.onSurfaceVariant}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuRow}
          activeOpacity={0.85}
          onPress={() => navigateTo('notifications')}
        >
          <View style={styles.menuIconBox}>
            <MaterialIcons
              name="notifications"
              size={20}
              color={COLORS.primary}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Notifications Center</Text>
            <Text style={styles.prefSub}>
              {unreadCount > 0
                ? `${unreadCount} unread studio alerts`
                : 'All studio alerts read'}
            </Text>
          </View>
          <MaterialIcons
            name="chevron-right"
            size={20}
            color={COLORS.onSurfaceVariant}
          />
        </TouchableOpacity>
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
            value={userProfile.smsAlerts}
            onValueChange={(v) => {
              updateUserProfile({ smsAlerts: v });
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
            value={userProfile.calendarSync}
            onValueChange={(v) => {
              updateUserProfile({ calendarSync: v });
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
              userProfile.beveragePref === 'Single-Malt / Espresso'
                ? 'Cold Brew on Tap'
                : 'Single-Malt / Espresso';
            updateUserProfile({ beveragePref: next });
            showToast(`Lounge drink set to: ${next}`);
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.prefTitle}>Complimentary Craft Lounge</Text>
            <Text style={styles.prefSub}>Pre-session beverage selection</Text>
          </View>
          <Text style={styles.beverageValue}>{userProfile.beveragePref}</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Actions & Account */}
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

      <View style={styles.quickLinksGrid}>
        <TouchableOpacity
          style={styles.quickLinkCard}
          onPress={() => setAppStage('onboarding')}
        >
          <MaterialIcons name="slideshow" size={18} color={COLORS.onSurfaceVariant} />
          <Text style={styles.quickLinkSubTitle}>Replay Intro</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickLinkCard}
          onPress={signOutUser}
        >
          <MaterialIcons name="logout" size={18} color={COLORS.error} />
          <Text style={[styles.quickLinkSubTitle, { color: COLORS.error }]}>
            Sign Out
          </Text>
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
    gap: 16,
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
    flex: 1,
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
    borderWidth: 1,
    borderColor: '#292828',
  },
  formulaHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  editFormulaLink: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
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
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 2,
  },
  menuIconBox: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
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
  quickLinkSubTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
});
