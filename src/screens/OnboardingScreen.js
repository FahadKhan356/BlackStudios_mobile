import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
  Dimensions,
  ScrollView,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { MOBILE_ASSETS, ONBOARDING_SLIDES } from '../data/mobileData';
import { GoldButton } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function OnboardingScreen() {
  const { setAppStage, signInAsVipGuest, showToast } = useMobile();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const currentSlide = ONBOARDING_SLIDES[activeIndex] || ONBOARDING_SLIDES[0];
  const isLastSlide = activeIndex === ONBOARDING_SLIDES.length - 1;

  const goToSlide = (nextIdx) => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.88,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
    setActiveIndex(nextIdx);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ x: nextIdx * SCREEN_WIDTH, animated: true });
    }
  };

  const handleNext = () => {
    if (!isLastSlide) {
      goToSlide(activeIndex + 1);
    } else {
      setAppStage('auth');
    }
  };

  const handleMomentumEnd = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (idx >= 0 && idx < ONBOARDING_SLIDES.length) {
      setActiveIndex(idx);
    }
  };

  return (
    <View style={styles.root}>
      {/* Top Brand Header */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <Image
            source={{ uri: MOBILE_ASSETS.logo }}
            style={styles.brandLogo}
            resizeMode="contain"
          />
          <View>
            <Text style={styles.brandKicker}>BLACKLINE STUDIOS</Text>
            <Text style={styles.brandLoc}>1214 BABCOCK RD • SAN ANTONIO</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.skipBtn}
          activeOpacity={0.8}
          onPress={() => setAppStage('auth')}
        >
          <Text style={styles.skipBtnText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Swipeable Visual Editorial Showcase */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumEnd}
        style={styles.carousel}
      >
        {ONBOARDING_SLIDES.map((slide) => (
          <View key={slide.id} style={styles.slidePage}>
            <View style={styles.heroCard}>
              <ImageBackground
                source={{ uri: slide.image }}
                style={styles.heroImage}
                imageStyle={{ borderRadius: RADIUS.lg }}
              >
                <View style={styles.heroScrim}>
                  <View style={styles.heroTopChip}>
                    <MaterialIcons
                      name={slide.icon}
                      size={15}
                      color={COLORS.primary}
                    />
                    <Text style={styles.heroTopChipText}>{slide.kicker}</Text>
                  </View>

                  <View style={styles.heroBottomMeta}>
                    <View style={styles.verifiedTag}>
                      <MaterialIcons
                        name="verified"
                        size={14}
                        color={COLORS.onPrimaryFixed}
                      />
                      <Text style={styles.verifiedTagText}>
                        EST. SAN ANTONIO FLAGSHIP
                      </Text>
                    </View>
                  </View>
                </View>
              </ImageBackground>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Editorial Copy & Highlight Pills */}
      <Animated.View style={[styles.copySection, { opacity: fadeAnim }]}>
        {/* Progress Dots */}
        <View style={styles.dotsRow}>
          {ONBOARDING_SLIDES.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <TouchableOpacity
                key={s.id}
                onPress={() => goToSlide(idx)}
                style={[styles.dot, active && styles.dotActive]}
              />
            );
          })}
        </View>

        <Text style={styles.slideTitle}>{currentSlide.title}</Text>
        <Text style={styles.slideSubtitle}>{currentSlide.subtitle}</Text>

        <View style={styles.highlightsRow}>
          {currentSlide.highlights.map((label) => (
            <View key={label} style={styles.highlightPill}>
              <View style={styles.highlightDot} />
              <Text style={styles.highlightText}>{label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Bottom CTA Stack */}
      <View style={styles.footerActions}>
        <GoldButton
          label={isLastSlide ? 'Get Started — Sign In' : 'Continue'}
          icon="arrow-forward"
          onPress={handleNext}
        />

        <View style={styles.secondaryLinksRow}>
          <TouchableOpacity
            style={styles.ghostLinkBtn}
            onPress={() => setAppStage('auth')}
            activeOpacity={0.8}
          >
            <Text style={styles.ghostLinkMuted}>Returning VIP? </Text>
            <Text style={styles.ghostLinkBrass}>Sign In</Text>
          </TouchableOpacity>

          <Text style={styles.linkDivider}>•</Text>

          <TouchableOpacity
            style={styles.ghostLinkBtn}
            onPress={() => {
              signInAsVipGuest().catch((err) => {
                showToast(
                  err?.message || 'Unable to start guest session',
                  'error-outline'
                );
              });
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.ghostLinkBrass}>Guest Access</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.surface,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  topBar: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandLogo: {
    width: 34,
    height: 34,
  },
  brandKicker: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: COLORS.primary,
  },
  brandLoc: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: COLORS.onSurfaceVariant,
    marginTop: 1,
  },
  skipBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  skipBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  carousel: {
    flexGrow: 0,
  },
  slidePage: {
    width: SCREEN_WIDTH,
    paddingHorizontal: 18,
    paddingTop: 6,
  },
  heroCard: {
    height: 320,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceContainerLow,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  heroImage: {
    flex: 1,
  },
  heroScrim: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(14, 14, 14, 0.42)',
  },
  heroTopChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(19, 19, 19, 0.86)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  heroTopChipText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  heroBottomMeta: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  verifiedTagText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.onPrimaryFixed,
  },
  copySection: {
    paddingHorizontal: 20,
    gap: 12,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  dotActive: {
    width: 28,
    backgroundColor: COLORS.primary,
  },
  slideTitle: {
    ...TYPOGRAPHY.headlineLgMobile,
    color: COLORS.onSurface,
  },
  slideSubtitle: {
    ...TYPOGRAPHY.bodyMd,
    color: COLORS.onSurfaceVariant,
    lineHeight: 21,
  },
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
  },
  highlightPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surfaceContainer,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  highlightDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  highlightText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  footerActions: {
    paddingHorizontal: 20,
    gap: 14,
  },
  secondaryLinksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  ghostLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ghostLinkMuted: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
  },
  ghostLinkBrass: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  linkDivider: {
    color: COLORS.outlineVariant,
    fontSize: 12,
  },
});
