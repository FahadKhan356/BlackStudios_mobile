import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Image,
  Modal,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import {
  ALL_MOBILE_SERVICES,
  LOOKBOOK_ITEMS,
  MOBILE_BARBERS,
} from '../data/mobileData';
import { GoldButton, ScreenSubHeader } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

const LOOK_FILTERS = [
  { key: 'all', label: 'All Cuts' },
  { key: 'fades', label: 'Fades' },
  { key: 'crops', label: 'Crops' },
  { key: 'beard', label: 'Beard Sculpt' },
  { key: 'classic', label: 'Classic' },
  { key: 'saved', label: 'Saved' },
];

export default function LookbookScreen() {
  const {
    goBack,
    savedLookIds,
    toggleSaveLook,
    quickBookBarber,
    navigateTo,
    setBarberNotes,
    lookbookItems,
    barbers,
    services,
  } = useMobile();

  const [filter, setFilter] = useState('all');
  const [activeLook, setActiveLook] = useState(null);

  const filteredItems = lookbookItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'saved') return savedLookIds.includes(item.id);
    return item.category === filter;
  });

  const activeBarber = activeLook
    ? barbers.find((b) => b.id === activeLook.barberId) || barbers[0]
    : null;
  const activeService = activeLook
    ? services.find((s) => s.id === activeLook.serviceId)
    : null;

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="STUDIO ARCHIVE"
        title="Lookbook & Cuts"
        onBack={goBack}
        rightLabel={`${savedLookIds.length} Saved`}
        rightIcon="bookmark"
        onRightPress={() =>
          setFilter((prev) => (prev === 'saved' ? 'all' : 'saved'))
        }
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Editorial Intro */}
        <View style={styles.introBlock}>
          <Text style={styles.introTitle}>Straight From Our Chairs</Text>
          <Text style={styles.introSub}>
            Save looks to your personal inspiration vault or book any cut with
            its exact barber &amp; formula pre-loaded.
          </Text>
        </View>

        {/* Category Filter Strip */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersRow}
        >
          {LOOK_FILTERS.map((tab) => {
            const active = filter === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setFilter(tab.key)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    active && styles.filterPillTextActive,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 2-Column Lookbook Grid */}
        {filteredItems.length === 0 ? (
          <View style={styles.emptyCard}>
            <MaterialIcons
              name="bookmark-border"
              size={40}
              color={COLORS.outline}
            />
            <Text style={styles.emptyTitle}>No saved looks yet</Text>
            <Text style={styles.emptySub}>
              Tap the bookmark icon on any studio cut to keep it handy for your
              next chair visit.
            </Text>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={() => setFilter('all')}
            >
              <Text style={styles.resetBtnText}>Browse All Cuts</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.gridWrap}>
            {filteredItems.map((cut) => {
              const isSaved = savedLookIds.includes(cut.id);
              return (
                <TouchableOpacity
                  key={cut.id}
                  style={styles.gridCard}
                  activeOpacity={0.88}
                  onPress={() => setActiveLook(cut)}
                >
                  <ImageBackground
                    source={{ uri: cut.image }}
                    style={styles.cardImage}
                    imageStyle={{ borderRadius: RADIUS.md }}
                  >
                    <View style={styles.cardTopRow}>
                      <View style={styles.durationChip}>
                        <Text style={styles.durationChipText}>
                          {cut.duration}
                        </Text>
                      </View>

                      <TouchableOpacity
                        style={[
                          styles.saveCircle,
                          isSaved && styles.saveCircleActive,
                        ]}
                        onPress={() => toggleSaveLook(cut.id)}
                        activeOpacity={0.85}
                      >
                        <MaterialIcons
                          name={isSaved ? 'bookmark' : 'bookmark-border'}
                          size={16}
                          color={
                            isSaved
                              ? COLORS.onPrimaryFixed
                              : COLORS.onSurface
                          }
                        />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.cardBottomOverlay}>
                      <Text style={styles.cutTitle} numberOfLines={1}>
                        {cut.title}
                      </Text>
                      <Text style={styles.cutSub} numberOfLines={1}>
                        {cut.subtitle}
                      </Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Look Detail Modal */}
      <Modal
        visible={!!activeLook}
        transparent
        animationType="slide"
        onRequestClose={() => setActiveLook(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            {activeLook && activeBarber && (
              <>
                <View style={styles.modalImgWrap}>
                  <Image
                    source={{ uri: activeLook.image }}
                    style={styles.modalImage}
                  />
                  <TouchableOpacity
                    style={styles.modalCloseBtn}
                    onPress={() => setActiveLook(null)}
                  >
                    <MaterialIcons
                      name="close"
                      size={18}
                      color={COLORS.onSurface}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.modalBody}>
                  <View style={styles.modalTitleRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.modalKicker}>
                        BLACKLINE PORTFOLIO • {activeLook.category.toUpperCase()}
                      </Text>
                      <Text style={styles.modalTitle}>{activeLook.title}</Text>
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.saveCircle,
                        savedLookIds.includes(activeLook.id) &&
                          styles.saveCircleActive,
                      ]}
                      onPress={() => toggleSaveLook(activeLook.id)}
                    >
                      <MaterialIcons
                        name={
                          savedLookIds.includes(activeLook.id)
                            ? 'bookmark'
                            : 'bookmark-border'
                        }
                        size={18}
                        color={
                          savedLookIds.includes(activeLook.id)
                            ? COLORS.onPrimaryFixed
                            : COLORS.onSurface
                        }
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Cut Formula Card */}
                  <View style={styles.formulaBox}>
                    <Text style={styles.formulaKicker}>BARBER FORMULA</Text>
                    <Text style={styles.formulaText}>{activeLook.formula}</Text>
                  </View>

                  {/* Barber Credit Row */}
                  <TouchableOpacity
                    style={styles.barberCreditRow}
                    onPress={() => {
                      const bid = activeBarber.id;
                      setActiveLook(null);
                      navigateTo('barber-detail', { barberId: bid });
                    }}
                  >
                    <Image
                      source={{ uri: activeBarber.avatar }}
                      style={styles.creditAvatar}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.creditName}>{activeBarber.name}</Text>
                      <Text style={styles.creditSub}>
                        {activeBarber.role} •{' '}
                        {activeService
                          ? `${activeService.name} ($${activeService.price})`
                          : activeLook.duration}
                      </Text>
                    </View>
                    <MaterialIcons
                      name="chevron-right"
                      size={20}
                      color={COLORS.primary}
                    />
                  </TouchableOpacity>

                  <GoldButton
                    label="Book This Exact Look"
                    icon="event-available"
                    onPress={() => {
                      const { barberId, serviceId, formula } = activeLook;
                      setActiveLook(null);
                      setBarberNotes(formula);
                      quickBookBarber(barberId, undefined, serviceId);
                    }}
                  />
                </View>
              </>
            )}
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
    paddingTop: 14,
    paddingBottom: 90,
    gap: 16,
  },
  introBlock: {
    gap: 4,
  },
  introTitle: {
    ...TYPOGRAPHY.headlineMd,
    color: COLORS.onSurface,
  },
  introSub: {
    ...TYPOGRAPHY.bodySm,
    color: COLORS.onSurfaceVariant,
    lineHeight: 18,
  },
  filtersRow: {
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerLow,
  },
  filterPillActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  filterPillTextActive: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  gridCard: {
    width: '48%',
    height: 224,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceContainerLow,
  },
  cardImage: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  durationChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(14, 14, 14, 0.78)',
  },
  durationChipText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  saveCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(19, 19, 19, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveCircleActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  cardBottomOverlay: {
    padding: 11,
    backgroundColor: 'rgba(14, 14, 14, 0.76)',
  },
  cutTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  cutSub: {
    fontSize: 10,
    color: COLORS.primary,
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 32,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  emptySub: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 18,
  },
  resetBtn: {
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primaryContainer,
  },
  resetBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.surfaceContainer,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  modalImgWrap: {
    position: 'relative',
  },
  modalImage: {
    width: '100%',
    height: 240,
  },
  modalCloseBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(14, 14, 14, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    padding: 18,
    gap: 14,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  modalTitle: {
    ...TYPOGRAPHY.headlineMd,
    color: COLORS.onSurface,
    marginTop: 2,
  },
  formulaBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 12,
    gap: 4,
  },
  formulaKicker: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  formulaText: {
    fontSize: 13,
    color: COLORS.onSurface,
    lineHeight: 19,
  },
  barberCreditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 11,
  },
  creditAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  creditName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  creditSub: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
});
