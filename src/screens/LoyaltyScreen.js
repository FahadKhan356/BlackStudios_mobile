import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { LOYALTY_REWARDS } from '../data/mobileData';
import { ScreenSubHeader } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

const TIER_GOAL = 1000;

const VIP_PERKS = [
  {
    icon: 'bolt',
    title: 'Priority Slots',
    sub: '48h early weekend access',
  },
  {
    icon: 'local-bar',
    title: 'Craft Lounge',
    sub: 'Espresso & single-malt bar',
  },
  {
    icon: 'verified-user',
    title: 'Zero Fee Cancel',
    sub: 'Up to 2h prior to chair',
  },
  {
    icon: 'auto-awesome',
    title: 'Saved Blueprint',
    sub: 'Synced across all barbers',
  },
];

export default function LoyaltyScreen() {
  const {
    goBack,
    userProfile,
    loyaltyPoints,
    loyaltyLedger,
    loyaltyRewards,
    redeemedRewardIds,
    redeemReward,
    setQrPassModalOpen,
    showToast,
  } = useMobile();

  const memberCode = userProfile.memberCode || '#BLS-8492';
  const referralCode = userProfile.referralCode || 'MARCUS-VIP25';

  const progressRatio = Math.min(1, loyaltyPoints / TIER_GOAL);
  const pointsRemaining = Math.max(0, TIER_GOAL - loyaltyPoints);

  const handleShareReferral = () => {
    Share.share({
      message:
        'Join me at BlackLine Studios (1214 Babcock Rd, San Antonio). Use code MARCUS-VIP25 for $15 off your first signature cut.',
    }).catch(() => showToast('Referral code MARCUS-VIP25 copied', 'content-copy'));
  };

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="BLACKLINE PRIVILEGE"
        title="VIP Loyalty & Perks"
        onBack={goBack}
        rightIcon="qr-code-2"
        onRightPress={() => setQrPassModalOpen(true)}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Obsidian Metallic Membership Card */}
        <View style={styles.vipCard}>
          <View style={styles.vipCardTop}>
            <View style={styles.tierBadge}>
              <MaterialIcons
                name="workspace-premium"
                size={15}
                color={COLORS.onPrimaryFixed}
              />
              <Text style={styles.tierBadgeText}>{userProfile.tier}</Text>
            </View>
            <Text style={styles.memberId}>{memberCode}</Text>
          </View>

          <View style={styles.pointsRow}>
            <View>
              <Text style={styles.pointsKicker}>OBSIDIAN POINTS BALANCE</Text>
              <View style={styles.pointsValRow}>
                <Text style={styles.pointsBig}>{loyaltyPoints}</Text>
                <Text style={styles.pointsUnit}>PTS</Text>
              </View>
            </View>

            <View style={styles.attendanceChip}>
              <Text style={styles.attendanceVal}>
                {userProfile.attendanceScore}%
              </Text>
              <Text style={styles.attendanceLbl}>PUNCTUALITY</Text>
            </View>
          </View>

          {/* Tier II Progress */}
          <View style={styles.progressBlock}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLeft}>Tier I Founding VIP</Text>
              <Text style={styles.progressRight}>
                {pointsRemaining > 0
                  ? `${pointsRemaining} pts to Tier II Obsidian`
                  : 'Tier II Obsidian Unlocked'}
              </Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.round(progressRatio * 100)}%` },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Active Privileges Grid */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Active Tier I Privileges</Text>
          <View style={styles.perksGrid}>
            {VIP_PERKS.map((perk) => (
              <View key={perk.title} style={styles.perkTile}>
                <View style={styles.perkIconCircle}>
                  <MaterialIcons
                    name={perk.icon}
                    size={18}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.perkTitle}>{perk.title}</Text>
                <Text style={styles.perkSub}>{perk.sub}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Redeemable Studio Rewards */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeadRow}>
            <Text style={styles.sectionTitle}>Redeem Studio Rewards</Text>
            <Text style={styles.sectionKicker}>1 PT PER $1 SPENT</Text>
          </View>

          <View style={{ gap: 10 }}>
            {loyaltyRewards.map((reward) => {
              const redeemed = redeemedRewardIds.includes(reward.id);
              const canAfford = loyaltyPoints >= reward.points;
              return (
                <View
                  key={reward.id}
                  style={[
                    styles.rewardCard,
                    redeemed && styles.rewardCardRedeemed,
                  ]}
                >
                  <View style={styles.rewardIconBox}>
                    <MaterialIcons
                      name={reward.icon}
                      size={22}
                      color={COLORS.primary}
                    />
                  </View>

                  <View style={{ flex: 1, gap: 2 }}>
                    <View style={styles.rewardTagRow}>
                      <Text style={styles.rewardTag}>{reward.tag}</Text>
                      <Text style={styles.rewardPts}>{reward.points} PTS</Text>
                    </View>
                    <Text style={styles.rewardTitle}>{reward.title}</Text>
                    <Text style={styles.rewardSub}>{reward.subtitle}</Text>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.redeemBtn,
                      redeemed
                        ? styles.redeemBtnDone
                        : canAfford
                        ? styles.redeemBtnActive
                        : styles.redeemBtnLocked,
                    ]}
                    activeOpacity={0.85}
                    onPress={() => redeemReward(reward)}
                  >
                    <Text
                      style={[
                        styles.redeemBtnText,
                        redeemed
                          ? styles.redeemBtnTextDone
                          : canAfford
                          ? styles.redeemBtnTextActive
                          : styles.redeemBtnTextLocked,
                      ]}
                    >
                      {redeemed ? 'Active' : canAfford ? 'Redeem' : 'Locked'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </View>

        {/* Referral Card */}
        <View style={styles.referralCard}>
          <View style={styles.referralTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.referralKicker}>INVITE A GENTLEMAN</Text>
              <Text style={styles.referralTitle}>
                Give $15, Earn 250 Obsidian Pts
              </Text>
              <Text style={styles.referralBody}>
                Share your founding code. Credits automatically apply after
                their first studio visit.
              </Text>
            </View>
            <MaterialIcons
              name="card-giftcard"
              size={28}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.codeRow}>
            <View style={styles.codeBox}>
              <Text style={styles.codeValue}>{referralCode}</Text>
            </View>
            <TouchableOpacity
              style={styles.shareCodeBtn}
              onPress={handleShareReferral}
              activeOpacity={0.85}
            >
              <MaterialIcons
                name="share"
                size={16}
                color={COLORS.onPrimaryFixed}
              />
              <Text style={styles.shareCodeText}>Invite</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Immutable Points Ledger (Live from Firestore users/{uid}/loyaltyLedger) */}
        {loyaltyLedger.length > 0 && (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Points Activity Ledger</Text>
            <View style={{ gap: 8 }}>
              {loyaltyLedger.map((entry) => (
                <View key={entry.id} style={styles.ledgerRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rewardTitle}>
                      {entry.description || entry.type}
                    </Text>
                    <Text style={styles.rewardSub}>
                      Balance after: {entry.balanceAfter} pts
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.ledgerDelta,
                      entry.pointsDelta >= 0
                        ? { color: COLORS.emeraldText }
                        : { color: COLORS.primary },
                    ]}
                  >
                    {entry.pointsDelta >= 0
                      ? `+${entry.pointsDelta}`
                      : entry.pointsDelta}{' '}
                    PTS
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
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
  vipCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 18,
    gap: 18,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  vipCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primaryContainer,
  },
  tierBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.onPrimaryFixed,
  },
  memberId: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.onSurfaceVariant,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pointsKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.onSurfaceVariant,
  },
  pointsValRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 2,
  },
  pointsBig: {
    fontSize: 38,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: -1,
  },
  pointsUnit: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
  },
  attendanceChip: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  attendanceVal: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.emeraldText,
  },
  attendanceLbl: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: COLORS.onSurfaceVariant,
    marginTop: 1,
  },
  progressBlock: {
    gap: 8,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLeft: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  progressRight: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.surfaceContainerLowest,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: COLORS.primaryContainer,
  },
  sectionBlock: {
    gap: 10,
  },
  sectionHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    ...TYPOGRAPHY.headlineSm,
    color: COLORS.onSurface,
  },
  sectionKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  perksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  perkTile: {
    width: '48%',
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 13,
    gap: 6,
  },
  perkIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.brassSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  perkTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  perkSub: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  rewardCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  rewardCardRedeemed: {
    backgroundColor: COLORS.surfaceContainer,
    borderColor: COLORS.brassBorder,
  },
  rewardIconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rewardTag: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  rewardPts: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
  },
  rewardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  rewardSub: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  redeemBtn: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
  },
  redeemBtnActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  redeemBtnDone: {
    backgroundColor: COLORS.emeraldBg,
  },
  redeemBtnLocked: {
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  redeemBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
  redeemBtnTextActive: {
    color: COLORS.onPrimaryFixed,
  },
  redeemBtnTextDone: {
    color: COLORS.emeraldText,
  },
  redeemBtnTextLocked: {
    color: COLORS.outline,
  },
  referralCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: '#2e2d2d',
  },
  referralTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  referralKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  referralTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 2,
  },
  referralBody: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
    lineHeight: 17,
  },
  codeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  codeBox: {
    flex: 1,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeValue: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.primary,
  },
  shareCodeBtn: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  shareCodeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  ledgerRow: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  ledgerDelta: {
    fontSize: 13,
    fontWeight: '700',
  },
});
