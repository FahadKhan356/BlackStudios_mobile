import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Modal,
  TextInput,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { GoldButton, ScreenSubHeader } from '../components/ObsidianUI';
import {
  submitVerifiedBarberReview,
  subscribeBarberReviews,
} from '../services/engagementService';
import { useMobile } from '../context/MobileContext';

export default function BarberDetailScreen({ barberId }) {
  const {
    goBack,
    quickBookBarber,
    navigateTo,
    barbers,
    lookbookItems,
    upcomingDays,
    appointments,
    authUser,
    userProfile,
    showToast,
  } = useMobile();

  const barber = barbers.find((b) => b.id === barberId) || barbers[0] || null;
  const portfolioCuts = barber
    ? lookbookItems.filter((c) => c.barberId === barber.id)
    : [];
  const firstName = barber ? barber.name.split(' ')[0] : '';

  const [liveReviews, setLiveReviews] = useState([]);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!barber?.id) return () => {};
    const unsub = subscribeBarberReviews(
      barber.id,
      (items) => setLiveReviews(items),
      () => {}
    );
    return () => unsub();
  }, [barber?.id]);

  if (!barber) {
    return (
      <View style={styles.wrapper}>
        <ScreenSubHeader kicker="MASTER ARTISAN" title="Specialist" onBack={goBack} />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ color: COLORS.onSurfaceVariant, fontSize: 13 }}>
            Specialist profile unavailable.
          </Text>
        </View>
      </View>
    );
  }

  const nextAvailableSlots = (upcomingDays || [])
    .filter((d) => !d.closed)
    .slice(0, 4)
    .map((d, idx) => {
      const times = ['02:00 PM', '11:15 AM', '04:15 PM', '01:00 PM'];
      return `${d.dayName} • ${times[idx % times.length]}`;
    });

  const displayedReviews = liveReviews;

  // Eligible completed visit with this barber for verified review rules
  const eligibleVisit = (appointments?.past || []).find(
    (a) =>
      a.barberId === barber.id &&
      a.rawStatus === 'completed' &&
      !liveReviews.some((r) => r.appointmentId === a.id)
  );

  const handleSubmitReview = async () => {
    if (!authUser || !eligibleVisit) return;
    if (!reviewComment.trim()) {
      showToast('Please write a brief note about your cut', 'error-outline');
      return;
    }
    setSubmittingReview(true);
    try {
      await submitVerifiedBarberReview({
        barberId: barber.id,
        appointmentId: eligibleVisit.id,
        userId: authUser.uid,
        authorDisplayName: userProfile.name,
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setReviewModalOpen(false);
      setReviewComment('');
      showToast('Verified review published to studio', 'verified');
    } catch (err) {
      showToast(err?.message || 'Unable to publish review', 'error-outline');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="MASTER ARTISAN"
        title={barber.name}
        onBack={goBack}
        rightIcon="share"
        onRightPress={() =>
          showToast(`Shared ${barber.name}'s BlackLine profile link`, 'share')
        }
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Profile Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.avatarWrap}>
              <Image
                source={{ uri: barber.avatar }}
                style={styles.heroAvatar}
              />
              <View style={styles.verifiedBadge}>
                <MaterialIcons
                  name="verified"
                  size={15}
                  color={COLORS.onPrimaryFixed}
                />
              </View>
            </View>

            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.roleKicker}>
                {barber.craftTitle.toUpperCase()}
              </Text>
              <Text style={styles.heroName}>{barber.name}</Text>
              <View style={styles.chairRow}>
                <MaterialIcons
                  name="chair"
                  size={14}
                  color={COLORS.primary}
                />
                <Text style={styles.chairText}>{barber.chair}</Text>
              </View>
              <Text style={styles.igHandle}>{barber.instagram}</Text>
            </View>
          </View>

          {/* Metrics Grid */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricTile}>
              <View style={styles.ratingInline}>
                <MaterialIcons name="star" size={15} color={COLORS.primary} />
                <Text style={styles.metricVal}>{barber.rating}</Text>
              </View>
              <Text style={styles.metricLabel}>
                {barber.reviewCount} REVIEWS
              </Text>
            </View>

            <View style={styles.metricTile}>
              <Text style={styles.metricVal}>{barber.experience}</Text>
              <Text style={styles.metricLabel}>EXPERIENCE</Text>
            </View>

            <View style={styles.metricTile}>
              <Text style={styles.metricVal}>{barber.cutsCompleted}</Text>
              <Text style={styles.metricLabel}>CHAIR VISITS</Text>
            </View>
          </View>
        </View>

        {/* Next Available Slots */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeadRow}>
            <Text style={styles.sectionTitle}>Next Available Slots</Text>
            <Text style={styles.tapHint}>TAP TO CLAIM</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.slotsScroll}
          >
            {nextAvailableSlots.map((slotStr, index) => {
              const parts = slotStr.split('•').map((s) => s.trim());
              const timeToken = parts[1] || '02:00 PM';
              return (
                <TouchableOpacity
                  key={slotStr}
                  style={[
                    styles.slotPill,
                    index === 0 && styles.slotPillPrimary,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => quickBookBarber(barber.id, timeToken)}
                >
                  <MaterialIcons
                    name={index === 0 ? 'bolt' : 'schedule'}
                    size={15}
                    color={
                      index === 0 ? COLORS.onPrimaryFixed : COLORS.primary
                    }
                  />
                  <Text
                    style={[
                      styles.slotPillText,
                      index === 0 && styles.slotPillTextPrimary,
                    ]}
                  >
                    {slotStr}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* About & Specialties */}
        <View style={styles.bioCard}>
          <Text style={styles.cardKicker}>CRAFT PHILOSOPHY</Text>
          <Text style={styles.bioText}>{barber.bio}</Text>

          <View style={styles.specialtiesWrap}>
            {barber.specialties.map((spec) => (
              <View key={spec} style={styles.specialtyChip}>
                <Text style={styles.specialtyText}>{spec}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Signature Work Portfolio */}
        {portfolioCuts.length > 0 && (
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHeadRow}>
              <Text style={styles.sectionTitle}>
                Recent Work by {firstName}
              </Text>
              <TouchableOpacity onPress={() => navigateTo('lookbook')}>
                <Text style={styles.viewAllLink}>Full Lookbook</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.portfolioRow}
            >
              {portfolioCuts.map((cut) => (
                <TouchableOpacity
                  key={cut.id}
                  style={styles.portfolioTile}
                  activeOpacity={0.88}
                  onPress={() =>
                    quickBookBarber(barber.id, undefined, cut.serviceId)
                  }
                >
                  <ImageBackground
                    source={{ uri: cut.image }}
                    style={styles.portfolioImg}
                    imageStyle={{ borderRadius: RADIUS.md }}
                  >
                    <View style={styles.portfolioOverlay}>
                      <Text style={styles.portfolioTitle}>{cut.title}</Text>
                      <Text style={styles.portfolioSub}>
                        {cut.duration} • Tap to book
                      </Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Verified Patron Reviews */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeadRow}>
            <Text style={styles.sectionTitle}>Verified Patron Reviews</Text>
            {eligibleVisit ? (
              <TouchableOpacity onPress={() => setReviewModalOpen(true)}>
                <Text style={styles.viewAllLink}>+ Write Review</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.tapHint}>{barber.rating} AVG</Text>
            )}
          </View>

          <View style={{ gap: 10 }}>
            {displayedReviews.length === 0 ? (
              <View style={styles.reviewCard}>
                <Text style={styles.reviewComment}>
                  No verified patron reviews yet. Complete an appointment with{' '}
                  {firstName} to leave the first verified review.
                </Text>
              </View>
            ) : (
              displayedReviews.map((rev) => (
                <View key={rev.id} style={styles.reviewCard}>
                  <View style={styles.reviewTop}>
                    <View style={styles.reviewerRow}>
                      <View style={styles.reviewerInitial}>
                        <Text style={styles.reviewerInitialText}>
                          {rev.author.charAt(0)}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.reviewerName}>{rev.author}</Text>
                        <Text style={styles.reviewDate}>{rev.date}</Text>
                      </View>
                    </View>

                    <View style={styles.reviewRatingPill}>
                      <MaterialIcons
                        name="star"
                        size={12}
                        color={COLORS.primary}
                      />
                      <Text style={styles.reviewRatingVal}>{rev.rating}</Text>
                    </View>
                  </View>

                  <Text style={styles.reviewComment}>{rev.comment}</Text>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Footer Book CTA */}
      <View style={styles.stickyFooter}>
        <View style={styles.footerInfo}>
          <Text style={styles.footerKicker}>RESERVE CHAIR</Text>
          <Text style={styles.footerName}>{barber.name}</Text>
        </View>
        <GoldButton
          label={`Book ${firstName}`}
          icon="event-available"
          onPress={() => quickBookBarber(barber.id)}
          style={styles.footerBtn}
        />
      </View>

      {/* Verified Review Modal */}
      <Modal
        visible={reviewModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setReviewModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.cardKicker}>VERIFIED VISIT REVIEW</Text>
            <Text style={styles.sectionTitle}>Rate {barber.name}</Text>

            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => setReviewRating(star)}
                  activeOpacity={0.8}
                >
                  <MaterialIcons
                    name={star <= reviewRating ? 'star' : 'star-border'}
                    size={30}
                    color={COLORS.primary}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.reviewInput}
              multiline
              numberOfLines={3}
              value={reviewComment}
              onChangeText={setReviewComment}
              placeholder="Share your experience with the cut & finish..."
              placeholderTextColor={COLORS.outline}
            />

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setReviewModalOpen(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <GoldButton
                label={submittingReview ? 'Publishing...' : 'Publish'}
                disabled={submittingReview}
                onPress={handleSubmitReview}
                style={{ flex: 1, height: 46 }}
              />
            </View>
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
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 120,
    gap: 20,
  },
  heroCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrap: {
    position: 'relative',
  },
  heroAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  verifiedBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.surfaceContainer,
  },
  roleKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  heroName: {
    ...TYPOGRAPHY.headlineMd,
    color: COLORS.onSurface,
  },
  chairRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  chairText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  igHandle: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.outline,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  metricTile: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 3,
  },
  ratingInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metricVal: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  metricLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: COLORS.onSurfaceVariant,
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
  tapHint: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  viewAllLink: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  slotsScroll: {
    gap: 8,
  },
  slotPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  slotPillPrimary: {
    backgroundColor: COLORS.primaryContainer,
  },
  slotPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  slotPillTextPrimary: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  bioCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 10,
  },
  cardKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  bioText: {
    ...TYPOGRAPHY.bodyMd,
    color: COLORS.onSurface,
    lineHeight: 21,
  },
  specialtiesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  specialtyChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  specialtyText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  portfolioRow: {
    gap: 10,
  },
  portfolioTile: {
    width: 175,
    height: 210,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceContainerLow,
  },
  portfolioImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  portfolioOverlay: {
    padding: 12,
    backgroundColor: 'rgba(14, 14, 14, 0.72)',
  },
  portfolioTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  portfolioSub: {
    fontSize: 11,
    color: COLORS.primary,
    marginTop: 2,
  },
  reviewCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 14,
    gap: 10,
  },
  reviewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reviewerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  reviewerInitial: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewerInitialText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  reviewerName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  reviewDate: {
    fontSize: 11,
    color: COLORS.outline,
  },
  reviewRatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  reviewRatingVal: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  reviewComment: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
    lineHeight: 19,
  },
  stickyFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#161616',
    borderTopWidth: 1,
    borderTopColor: '#262625',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  footerInfo: {
    flex: 1,
  },
  footerKicker: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  footerName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  footerBtn: {
    height: 46,
    paddingHorizontal: 22,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.overlayDark,
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 18,
    gap: 14,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  reviewInput: {
    minHeight: 88,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerLowest,
    padding: 12,
    color: COLORS.onSurface,
    fontSize: 13,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#2e2d2d',
  },
  modalCancelBtn: {
    height: 46,
    paddingHorizontal: 18,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
});
