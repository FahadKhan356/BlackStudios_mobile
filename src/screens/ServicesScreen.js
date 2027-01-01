import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { useMobile } from '../context/MobileContext';

const FILTER_TABS = [
  { key: 'all', label: 'All Services' },
  { key: 'haircuts', label: 'Haircuts' },
  { key: 'beard', label: 'Beard & Grooming' },
  { key: 'combos', label: 'Combos & Packages' },
];

const CATEGORY_GROUPS = [
  {
    key: 'haircuts',
    title: 'Haircuts',
    icon: 'content-cut',
    countLabel: '5 Offerings',
  },
  {
    key: 'beard',
    title: 'Beard & Grooming',
    icon: 'face',
    countLabel: '6 Offerings',
  },
  {
    key: 'combos',
    title: 'Combos & Packages',
    icon: 'stars',
    countLabel: 'Recommended',
  },
];

export default function ServicesScreen() {
  const {
    selectedServiceIds,
    toggleService,
    setActiveTab,
    navigateTo,
    services,
    catalogLoading,
  } = useMobile();

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const getFilteredServicesForGroup = (groupKey) => {
    if (activeFilter !== 'all' && activeFilter !== groupKey) return [];
    return services.filter((svc) => {
      if (svc.category !== groupKey) return false;
      if (!normalizedQuery) return true;
      return (
        svc.name.toLowerCase().includes(normalizedQuery) ||
        svc.description.toLowerCase().includes(normalizedQuery) ||
        (svc.tag && svc.tag.toLowerCase().includes(normalizedQuery))
      );
    });
  };

  const visibleGroups = CATEGORY_GROUPS.map((grp) => ({
    ...grp,
    items: getFilteredServicesForGroup(grp.key),
  })).filter((grp) => grp.items.length > 0);

  const selectedItems = services.filter((s) =>
    selectedServiceIds.includes(s.id)
  );
  const selectedTotal = selectedItems.reduce((sum, s) => sum + s.price, 0);
  const selectedDuration = selectedItems.reduce(
    (sum, s) => sum + s.duration,
    0
  );

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Editorial Studio Header & Search */}
        <View style={styles.headerBlock}>
          <View style={styles.headerLabelRow}>
            <Text style={styles.headerLabelCaps}>ARTISANAL GROOMING MENU</Text>
            <Text style={styles.headerCountText}>
              {services.length} Services Available
            </Text>
          </View>

          <View style={styles.searchBox}>
            <MaterialIcons
              name="search"
              size={20}
              color={COLORS.onSurfaceVariant}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search cuts, razor shaves, grooming..."
              placeholderTextColor={COLORS.outline}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                style={styles.clearBtn}
                onPress={() => setSearchQuery('')}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Segmented Category Filter Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterTabsRow}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setActiveFilter(tab.key)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Editorial Highlight / Visual Card */}
        <View style={styles.bannerCard}>
          <ImageBackground
            source={{ uri: MOBILE_ASSETS.servicesBanner }}
            style={styles.bannerImage}
            imageStyle={{ borderRadius: 12 }}
          >
            <View style={styles.bannerOverlay}>
              <Text style={styles.bannerKicker}>SIGNATURE RITUAL</Text>
              <Text style={styles.bannerTitle}>
                Craftsmanship in Every Line
              </Text>
              <Text style={styles.bannerSubtitle} numberOfLines={1}>
                Hot steam towels, precision shear work, and custom oil
                formulations.
              </Text>
            </View>
          </ImageBackground>
        </View>

        {/* Services Listing Stack */}
        {catalogLoading && services.length === 0 ? (
          <View style={styles.emptyStateBox}>
            <ActivityIndicator color={COLORS.primary} size="large" />
            <Text style={[styles.emptyStateSub, { marginTop: 12 }]}>
              Loading live grooming menu...
            </Text>
          </View>
        ) : visibleGroups.length === 0 ? (
          <View style={styles.emptyStateBox}>
            <MaterialIcons
              name="search-off"
              size={48}
              color={COLORS.outline}
              style={{ marginBottom: 8 }}
            />
            <Text style={styles.emptyStateTitle}>No services found</Text>
            <Text style={styles.emptyStateSub}>
              We couldn&apos;t find any treatments matching your criteria. Try
              resetting filters.
            </Text>
            <TouchableOpacity
              style={styles.resetSearchBtn}
              onPress={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
            >
              <Text style={styles.resetSearchBtnText}>Reset Search</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.groupsStack}>
            {visibleGroups.map((group) => (
              <View key={group.key} style={styles.categorySection}>
                <View style={styles.categoryHeaderRow}>
                  <View style={styles.categoryHeaderLeft}>
                    <MaterialIcons
                      name={group.icon}
                      size={20}
                      color={COLORS.primary}
                    />
                    <Text style={styles.categoryTitle}>{group.title}</Text>
                  </View>
                  <Text style={styles.categoryCount}>
                    {group.key === 'combos'
                      ? 'Recommended'
                      : `${group.items.length} Offerings`}
                  </Text>
                </View>

                <View style={styles.cardsStack}>
                  {group.items.map((item) => {
                    const isSelected = selectedServiceIds.includes(item.id);
                    return (
                      <TouchableOpacity
                        key={item.id}
                        style={[
                          styles.serviceCard,
                          isSelected && styles.serviceCardSelected,
                        ]}
                        activeOpacity={0.9}
                        onPress={() =>
                          navigateTo('service-detail', { serviceId: item.id })
                        }
                      >
                        <View style={styles.serviceTopRow}>
                          <View style={styles.serviceInfoCol}>
                            <View style={styles.serviceNameRow}>
                              <Text
                                style={styles.serviceName}
                                numberOfLines={1}
                              >
                                {item.name}
                              </Text>
                              {item.badge && (
                                <View style={styles.serviceBadge}>
                                  <Text style={styles.serviceBadgeText}>
                                    {item.badge.toUpperCase()}
                                  </Text>
                                </View>
                              )}
                            </View>
                            <Text style={styles.serviceDesc}>
                              {item.description}
                            </Text>
                          </View>

                          <View style={styles.servicePriceCol}>
                            <Text style={styles.servicePrice}>
                              ${item.price}
                            </Text>
                            <Text style={styles.serviceDurationMini}>
                              {item.duration} min
                            </Text>
                          </View>
                        </View>

                        <View style={styles.serviceBottomRow}>
                          <View style={styles.servicePillsRow}>
                            <View style={styles.metaPill}>
                              <MaterialIcons
                                name="schedule"
                                size={13}
                                color={COLORS.primary}
                              />
                              <Text style={styles.metaPillText}>
                                {item.duration} min
                              </Text>
                            </View>
                            {item.tag && (
                              <View style={styles.metaPill}>
                                <Text style={styles.metaPillText}>
                                  {item.tag}
                                </Text>
                              </View>
                            )}
                          </View>

                          <TouchableOpacity
                            style={[
                              styles.selectBtn,
                              isSelected && styles.selectBtnActive,
                            ]}
                            onPress={() => toggleService(item.id)}
                            activeOpacity={0.85}
                          >
                            <Text
                              style={[
                                styles.selectBtnText,
                                isSelected && styles.selectBtnTextActive,
                              ]}
                            >
                              {isSelected ? 'Added' : 'Select'}
                            </Text>
                            <MaterialIcons
                              name={isSelected ? 'check' : 'add'}
                              size={18}
                              color={
                                isSelected
                                  ? COLORS.onPrimaryFixed
                                  : COLORS.onSurface
                              }
                            />
                          </TouchableOpacity>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* FLOATING QUICK BOOKING BOTTOM BAR */}
      {selectedItems.length > 0 && (
        <View style={styles.floatingSummaryBar}>
          <View style={styles.summaryLeft}>
            <View style={styles.countCircle}>
              <Text style={styles.countCircleText}>{selectedItems.length}</Text>
            </View>
            <View style={styles.summaryTotals}>
              <View style={styles.summaryPriceRow}>
                <Text style={styles.summaryTotalLabel}>Total:</Text>
                <Text style={styles.summaryTotalValue}>${selectedTotal}</Text>
              </View>
              <Text style={styles.summaryDurationText} numberOfLines={1}>
                {selectedDuration} min total ritual
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.proceedBtn}
            activeOpacity={0.85}
            onPress={() => setActiveTab('book-appointment')}
          >
            <Text style={styles.proceedBtnText}>Proceed</Text>
            <MaterialIcons
              name="arrow-forward"
              size={19}
              color={COLORS.onPrimaryFixed}
            />
          </TouchableOpacity>
        </View>
      )}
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
    paddingTop: 12,
    paddingBottom: 170,
  },
  headerBlock: {
    gap: 8,
    marginBottom: 12,
  },
  headerLabelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  headerLabelCaps: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  headerCountText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  searchBox: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceContainerLow,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: COLORS.onSurface,
    fontSize: 14,
    height: '100%',
  },
  clearBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterTabsRow: {
    gap: 8,
    paddingBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: COLORS.surfaceContainerLow,
  },
  filterChipActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  filterChipTextActive: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  bannerCard: {
    height: 144,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceContainerLow,
    marginBottom: 20,
  },
  bannerImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bannerOverlay: {
    padding: 16,
    backgroundColor: 'rgba(28, 27, 27, 0.72)',
  },
  bannerKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 2,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  groupsStack: {
    gap: 24,
  },
  categorySection: {
    gap: 10,
  },
  categoryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 2,
  },
  categoryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  categoryCount: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
    letterSpacing: 0.6,
  },
  cardsStack: {
    gap: 10,
  },
  serviceCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  serviceCardSelected: {
    backgroundColor: COLORS.surfaceContainer,
    borderColor: 'rgba(197, 155, 99, 0.45)',
  },
  serviceTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  serviceInfoCol: {
    flex: 1,
    gap: 4,
  },
  serviceNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  serviceName: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  serviceBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    backgroundColor: 'rgba(236, 191, 132, 0.2)',
  },
  serviceBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.7,
  },
  serviceDesc: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    lineHeight: 17,
  },
  servicePriceCol: {
    alignItems: 'flex-end',
  },
  servicePrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  serviceDurationMini: {
    fontSize: 10,
    color: COLORS.outline,
    marginTop: 2,
  },
  serviceBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  servicePillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: COLORS.surfaceVariant,
  },
  metaPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  selectBtn: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceVariant,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  selectBtnActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  selectBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  selectBtnTextActive: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  emptyStateBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 12,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  emptyStateSub: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 4,
    maxWidth: 260,
  },
  resetSearchBtn: {
    marginTop: 16,
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetSearchBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  floatingSummaryBar: {
    position: 'absolute',
    bottom: 80,
    left: 16,
    right: 16,
    backgroundColor: COLORS.surfaceContainerHigh,
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(236, 191, 132, 0.25)',
  },
  summaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  countCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countCircleText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  summaryTotals: {
    flex: 1,
  },
  summaryPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  summaryTotalLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  summaryTotalValue: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.primary,
  },
  summaryDurationText: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  proceedBtn: {
    height: 46,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  proceedBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
});
