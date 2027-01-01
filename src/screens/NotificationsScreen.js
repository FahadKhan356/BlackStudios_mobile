import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { ScreenSubHeader } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

const FILTER_OPTIONS = [
  { key: 'all', label: 'All Alerts' },
  { key: 'bookings', label: 'Bookings' },
  { key: 'vip', label: 'VIP & Rewards' },
];

export default function NotificationsScreen() {
  const {
    goBack,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    setQrPassModalOpen,
    quickBookBarber,
    navigateTo,
  } = useMobile();

  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const todayItems = filtered.filter((n) => n.group === 'today');
  const earlierItems = filtered.filter((n) => n.group !== 'today');

  const handleNotificationAction = (item) => {
    markNotificationRead(item.id);
    switch (item.actionType) {
      case 'qr-pass':
        setQrPassModalOpen(true);
        break;
      case 'book-mateo':
        quickBookBarber('mateo', '02:00 PM');
        break;
      case 'loyalty':
        navigateTo('loyalty');
        break;
      case 'formula':
        navigateTo('barber-formula');
        break;
      default:
        break;
    }
  };

  const renderCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.notifCard, !item.read && styles.notifCardUnread]}
      activeOpacity={0.88}
      onPress={() => handleNotificationAction(item)}
    >
      <View style={styles.iconCol}>
        <View style={[styles.iconBox, !item.read && styles.iconBoxUnread]}>
          <MaterialIcons name={item.icon} size={20} color={COLORS.primary} />
        </View>
        {!item.read && <View style={styles.unreadDot} />}
      </View>

      <View style={{ flex: 1, gap: 6 }}>
        <View style={styles.cardTopRow}>
          <Text style={styles.notifTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.timeText}>{item.timeAgo}</Text>
        </View>

        <Text style={styles.notifBody}>{item.body}</Text>

        {item.actionLabel ? (
          <View style={styles.actionChipRow}>
            <TouchableOpacity
              style={styles.actionChip}
              onPress={() => handleNotificationAction(item)}
              activeOpacity={0.85}
            >
              <Text style={styles.actionChipText}>{item.actionLabel}</Text>
              <MaterialIcons
                name="arrow-forward"
                size={14}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="STUDIO CONCIERGE"
        title="Notifications"
        onBack={goBack}
        rightLabel={unreadCount > 0 ? 'Mark All' : 'All Read'}
        onRightPress={markAllNotificationsRead}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary & Filter Pills */}
        <View style={styles.filterBar}>
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setFilter(opt.key)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    active && styles.filterPillTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {filtered.length === 0 ? (
          <View style={styles.emptyCard}>
            <MaterialIcons
              name="notifications-none"
              size={40}
              color={COLORS.outline}
            />
            <Text style={styles.emptyTitle}>All caught up</Text>
            <Text style={styles.emptySub}>
              No notifications in this category right now.
            </Text>
          </View>
        ) : (
          <>
            {todayItems.length > 0 && (
              <View style={styles.groupBlock}>
                <Text style={styles.groupLabel}>TODAY</Text>
                <View style={{ gap: 10 }}>{todayItems.map(renderCard)}</View>
              </View>
            )}

            {earlierItems.length > 0 && (
              <View style={styles.groupBlock}>
                <Text style={styles.groupLabel}>EARLIER</Text>
                <View style={{ gap: 10 }}>{earlierItems.map(renderCard)}</View>
              </View>
            )}
          </>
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
    gap: 18,
  },
  filterBar: {
    flexDirection: 'row',
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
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
  groupBlock: {
    gap: 10,
  },
  groupLabel: {
    ...TYPOGRAPHY.labelSm,
    color: COLORS.onSurfaceVariant,
  },
  notifCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  notifCardUnread: {
    backgroundColor: COLORS.surfaceContainer,
    borderColor: COLORS.brassBorder,
  },
  iconCol: {
    alignItems: 'center',
    gap: 6,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxUnread: {
    backgroundColor: COLORS.brassSubtle,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  notifTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  timeText: {
    fontSize: 11,
    color: COLORS.outline,
  },
  notifBody: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    lineHeight: 18,
  },
  actionChipRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  actionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  actionChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  emptyCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 36,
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
  },
});
