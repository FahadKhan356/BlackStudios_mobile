import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { GoldButton, ScreenSubHeader } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

export default function ServiceDetailScreen({ serviceId }) {
  const {
    goBack,
    selectedServiceIds,
    toggleService,
    quickBookService,
    navigateTo,
    setActiveTab,
    services,
    barbers,
  } = useMobile();

  const service = services.find((s) => s.id === serviceId) || services[0] || null;

  if (!service) {
    return (
      <View style={styles.wrapper}>
        <ScreenSubHeader kicker="RITUAL DETAILS" title="Service" onBack={goBack} />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ color: COLORS.onSurfaceVariant, fontSize: 13 }}>
            Service details unavailable.
          </Text>
        </View>
      </View>
    );
  }

  const isSelected = selectedServiceIds.includes(service.id);
  const addOns = (service.recommendedAddOns || [])
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean);

  const recommendedBarbers = (service.recommendedBarberIds || [])
    .map((id) => barbers.find((b) => b.id === id))
    .filter(Boolean);

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="RITUAL DETAILS"
        title={service.name}
        onBack={goBack}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Treatment Summary */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.categoryBadge}>
              <MaterialIcons
                name="content-cut"
                size={14}
                color={COLORS.primary}
              />
              <Text style={styles.categoryBadgeText}>
                {service.category.toUpperCase()}
              </Text>
            </View>

            {service.badge ? (
              <View style={styles.goldBadge}>
                <Text style={styles.goldBadgeText}>
                  {service.badge.toUpperCase()}
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.serviceTitle}>{service.name}</Text>
          <Text style={styles.serviceDesc}>{service.description}</Text>

          <View style={styles.heroMetaRow}>
            <View style={styles.metaTile}>
              <Text style={styles.metaLabel}>INVESTMENT</Text>
              <Text style={styles.metaPrice}>${service.price}.00</Text>
            </View>
            <View style={styles.metaTile}>
              <Text style={styles.metaLabel}>DURATION</Text>
              <Text style={styles.metaValue}>{service.duration} mins</Text>
            </View>
            <View style={styles.metaTile}>
              <Text style={styles.metaLabel}>FINISHING</Text>
              <Text style={styles.metaValue} numberOfLines={1}>
                {service.tag || 'Studio Polish'}
              </Text>
            </View>
          </View>
        </View>

        {/* Ritual Sequence Timeline */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>The BlackLine Sequence</Text>
          <View style={styles.timelineCard}>
            {(service.steps || []).map((stepText, idx) => {
              const isLast = idx === service.steps.length - 1;
              return (
                <View key={stepText} style={styles.timelineRow}>
                  <View style={styles.timelineRail}>
                    <View style={styles.stepCircle}>
                      <Text style={styles.stepNum}>0{idx + 1}</Text>
                    </View>
                    {!isLast && <View style={styles.stepLine} />}
                  </View>
                  <View style={styles.stepTextWrap}>
                    <Text style={styles.stepBody}>{stepText}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Curated Add-Ons */}
        {addOns.length > 0 && (
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHeadRow}>
              <Text style={styles.sectionTitle}>Elevate Your Ritual</Text>
              <Text style={styles.sectionKicker}>OPTIONAL ADD-ONS</Text>
            </View>

            <View style={{ gap: 10 }}>
              {addOns.map((addon) => {
                const added = selectedServiceIds.includes(addon.id);
                return (
                  <TouchableOpacity
                    key={addon.id}
                    style={[
                      styles.addonCard,
                      added && styles.addonCardActive,
                    ]}
                    activeOpacity={0.85}
                    onPress={() => toggleService(addon.id)}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.addonName}>{addon.name}</Text>
                      <Text style={styles.addonMeta}>
                        +${addon.price} • {addon.duration} min
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.addonTogglePill,
                        added && styles.addonTogglePillActive,
                      ]}
                    >
                      <MaterialIcons
                        name={added ? 'check' : 'add'}
                        size={16}
                        color={
                          added ? COLORS.onPrimaryFixed : COLORS.onSurface
                        }
                      />
                      <Text
                        style={[
                          styles.addonToggleText,
                          added && styles.addonToggleTextActive,
                        ]}
                      >
                        {added ? 'Added' : 'Add'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* Recommended Specialists */}
        {recommendedBarbers.length > 0 && (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Recommended Artisans</Text>
            <View style={{ gap: 10 }}>
              {recommendedBarbers.map((barb) => (
                <TouchableOpacity
                  key={barb.id}
                  style={styles.barberRowCard}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigateTo('barber-detail', { barberId: barb.id })
                  }
                >
                  <Image
                    source={{ uri: barb.avatar }}
                    style={styles.barberAvatar}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.barberName}>{barb.name}</Text>
                    <Text style={styles.barberSub}>
                      {barb.role} • {barb.specialty}
                    </Text>
                  </View>
                  <View style={styles.ratingBadge}>
                    <MaterialIcons
                      name="star"
                      size={12}
                      color={COLORS.primary}
                    />
                    <Text style={styles.ratingVal}>{barb.rating}</Text>
                  </View>
                  <MaterialIcons
                    name="chevron-right"
                    size={20}
                    color={COLORS.onSurfaceVariant}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Complimentary Inclusion Notice */}
        <View style={styles.inclusionBanner}>
          <MaterialIcons name="local-cafe" size={20} color={COLORS.primary} />
          <Text style={styles.inclusionText}>
            Includes complimentary espresso or single-malt lounge pour and
            flexible 2-hour free cancellation.
          </Text>
        </View>
      </ScrollView>

      {/* Sticky Footer Action Bar */}
      <View style={styles.stickyFooter}>
        <TouchableOpacity
          style={[styles.toggleRitualBtn, isSelected && styles.toggleRitualBtnActive]}
          onPress={() => toggleService(service.id)}
          activeOpacity={0.85}
        >
          <MaterialIcons
            name={isSelected ? 'check' : 'add'}
            size={18}
            color={isSelected ? COLORS.primary : COLORS.onSurface}
          />
          <Text
            style={[
              styles.toggleRitualText,
              isSelected && { color: COLORS.primary },
            ]}
          >
            {isSelected ? 'In Ritual' : 'Add'}
          </Text>
        </TouchableOpacity>

        <GoldButton
          label={`Book • $${service.price}`}
          icon="arrow-forward"
          onPress={() => {
            if (!isSelected) {
              quickBookService(service.id);
            } else {
              setActiveTab('book-appointment');
            }
          }}
          style={{ flex: 1, height: 48 }}
        />
      </View>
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
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  goldBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.brassSubtle,
  },
  goldBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  serviceTitle: {
    ...TYPOGRAPHY.headlineLgMobile,
    color: COLORS.onSurface,
  },
  serviceDesc: {
    ...TYPOGRAPHY.bodyMd,
    color: COLORS.onSurfaceVariant,
    lineHeight: 21,
  },
  heroMetaRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  metaTile: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 10,
    gap: 3,
  },
  metaLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.outline,
  },
  metaPrice: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.primary,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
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
  timelineCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 16,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineRail: {
    alignItems: 'center',
    width: 30,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.brassSubtle,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  stepLine: {
    width: 1.5,
    flex: 1,
    minHeight: 18,
    backgroundColor: COLORS.surfaceContainerHighest,
    marginVertical: 4,
  },
  stepTextWrap: {
    flex: 1,
    paddingBottom: 16,
    paddingTop: 4,
  },
  stepBody: {
    fontSize: 13,
    color: COLORS.onSurface,
    lineHeight: 19,
  },
  addonCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  addonCardActive: {
    backgroundColor: COLORS.surfaceContainer,
    borderColor: COLORS.brassBorder,
  },
  addonName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  addonMeta: {
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 2,
    fontWeight: '600',
  },
  addonTogglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  addonTogglePillActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  addonToggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  addonToggleTextActive: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  barberRowCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  barberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  barberName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  barberSub: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  ratingVal: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  inclusionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 14,
  },
  inclusionText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    lineHeight: 17,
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
    gap: 10,
  },
  toggleRitualBtn: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerHigh,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  toggleRitualBtnActive: {
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  toggleRitualText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
});
