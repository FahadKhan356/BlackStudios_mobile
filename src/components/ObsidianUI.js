import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';

export function ScreenSubHeader({
  kicker,
  title,
  onBack,
  rightIcon,
  rightLabel,
  onRightPress,
}) {
  return (
    <View style={styles.subHeader}>
      <TouchableOpacity
        style={styles.iconCircle}
        onPress={onBack}
        activeOpacity={0.8}
      >
        <MaterialIcons name="arrow-back" size={20} color={COLORS.onSurface} />
      </TouchableOpacity>

      <View style={styles.subHeaderCenter}>
        {kicker ? <Text style={styles.subKicker}>{kicker}</Text> : null}
        <Text style={styles.subTitle} numberOfLines={1}>
          {title}
        </Text>
      </View>

      {rightIcon || rightLabel ? (
        <TouchableOpacity
          style={rightLabel ? styles.rightTextBtn : styles.iconCircle}
          onPress={onRightPress}
          activeOpacity={0.8}
        >
          {rightIcon ? (
            <MaterialIcons name={rightIcon} size={20} color={COLORS.primary} />
          ) : null}
          {rightLabel ? (
            <Text style={styles.rightLabelText}>{rightLabel}</Text>
          ) : null}
        </TouchableOpacity>
      ) : (
        <View style={styles.iconPlaceholder} />
      )}
    </View>
  );
}

export function GoldButton({
  label,
  icon,
  iconPosition = 'right',
  onPress,
  disabled = false,
  style,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.goldBtn,
        disabled && styles.goldBtnDisabled,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.85}
      disabled={disabled}
    >
      {icon && iconPosition === 'left' ? (
        <MaterialIcons name={icon} size={19} color={COLORS.onPrimaryFixed} />
      ) : null}
      <Text style={styles.goldBtnText}>{label}</Text>
      {icon && iconPosition === 'right' ? (
        <MaterialIcons name={icon} size={19} color={COLORS.onPrimaryFixed} />
      ) : null}
    </TouchableOpacity>
  );
}

export function SecondaryButton({ label, icon, onPress, style }) {
  return (
    <TouchableOpacity
      style={[styles.secondaryBtn, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {icon ? (
        <MaterialIcons name={icon} size={18} color={COLORS.onSurface} />
      ) : null}
      <Text style={styles.secondaryBtnText}>{label}</Text>
    </TouchableOpacity>
  );
}

export function SectionTitleRow({ title, subtitle, actionLabel, onAction }) {
  return (
    <View style={styles.sectionRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle ? (
          <Text style={styles.sectionSubtitle}>{subtitle}</Text>
        ) : null}
      </View>
      {actionLabel && onAction ? (
        <TouchableOpacity
          style={styles.sectionAction}
          onPress={onAction}
          activeOpacity={0.8}
        >
          <Text style={styles.sectionActionText}>{actionLabel}</Text>
          <MaterialIcons
            name="chevron-right"
            size={18}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function ObsidianDivider({ style }) {
  return <View style={[styles.divider, style]} />;
}

const styles = StyleSheet.create({
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#201f1f',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPlaceholder: {
    width: 40,
    height: 40,
  },
  subHeaderCenter: {
    flex: 1,
    alignItems: 'center',
  },
  subKicker: {
    ...TYPOGRAPHY.labelSm,
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  subTitle: {
    ...TYPOGRAPHY.headlineSm,
    color: COLORS.onSurface,
    marginTop: 1,
  },
  rightTextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    height: 36,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  rightLabelText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  goldBtn: {
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    shadowColor: '#C59B63',
    shadowOpacity: 0.28,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  goldBtnDisabled: {
    opacity: 0.45,
  },
  goldBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
    letterSpacing: 0.2,
  },
  secondaryBtn: {
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerHigh,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  sectionTitle: {
    ...TYPOGRAPHY.headlineSm,
    color: COLORS.onSurface,
  },
  sectionSubtitle: {
    ...TYPOGRAPHY.bodySm,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  sectionAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  sectionActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.surfaceContainerHigh,
  },
});
