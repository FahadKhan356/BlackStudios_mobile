import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { GoldButton, ScreenSubHeader } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

const FADE_OPTIONS = [
  'Low Drop Skin Fade',
  'Mid Shadow Fade',
  'High Skin Fade',
  'Classic Scissor Taper',
];

const GUARD_OPTIONS = ['Zero Skin', '#0.5 Shadow', '#1.5 Blend', '#2 Classic'];

const TOP_OPTIONS = [
  'Textured Scissor Crop',
  'Executive Side Part',
  'Natural Crown Weight',
  'Uniform Buzz',
];

const BEARD_OPTIONS = [
  'Straight-Razor Cheek Sculpt',
  'Hot Towel Close Shave',
  'Short Stubble Contour',
  'Clean Shaven',
];

const BEVERAGE_OPTIONS = [
  'Single-Malt / Espresso',
  'Cold Brew on Tap',
  'Sparkling Topo Chico',
];

export default function BarberFormulaScreen() {
  const {
    goBack,
    barberFormula,
    updateBarberFormula,
    userProfile,
    updateUserProfile,
    showToast,
  } = useMobile();

  const [fadeType, setFadeType] = useState(barberFormula.fadeType);
  const [guardSize, setGuardSize] = useState(barberFormula.guardSize);
  const [topStyle, setTopStyle] = useState(barberFormula.topStyle);
  const [beardStyle, setBeardStyle] = useState(barberFormula.beardStyle);
  const [notes, setNotes] = useState(barberFormula.notes);
  const [beveragePref, setBeveragePref] = useState(userProfile.beveragePref);
  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState(userProfile.phone);
  const [email, setEmail] = useState(userProfile.email);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await Promise.all([
        updateBarberFormula({
          fadeType,
          guardSize,
          topStyle,
          beardStyle,
          notes,
        }),
        updateUserProfile({
          name: name.trim() || userProfile.name,
          phone: phone.trim(),
          email: email.trim(),
          beveragePref,
        }),
      ]);
      showToast('Barber formula & VIP profile synced to studio', 'verified');
      goBack();
    } finally {
      setSaving(false);
    }
  };

  const renderPillSelector = (label, options, value, onSelect) => (
    <View style={styles.selectorGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.pillsWrap}>
        {options.map((opt) => {
          const active = value === opt;
          return (
            <TouchableOpacity
              key={opt}
              style={[styles.choicePill, active && styles.choicePillActive]}
              activeOpacity={0.85}
              onPress={() => onSelect(opt)}
            >
              <Text
                style={[
                  styles.choicePillText,
                  active && styles.choicePillTextActive,
                ]}
              >
                {opt}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <ScreenSubHeader
        kicker="GROOMING BLUEPRINT"
        title="Formula & Profile"
        onBack={goBack}
        rightLabel="Save"
        onRightPress={handleSave}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Live Chair Preview Card */}
        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <MaterialIcons name="auto-awesome" size={16} color={COLORS.primary} />
            <Text style={styles.previewKicker}>
              CHAIR BRIEF • VISIBLE TO YOUR BARBER
            </Text>
          </View>
          <Text style={styles.previewSummary}>
            {guardSize} • {fadeType} • {topStyle}
          </Text>
          <Text style={styles.previewSub}>
            Beard: {beardStyle} • Lounge: {beveragePref}
          </Text>
        </View>

        {/* Cut Specifications */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Hair &amp; Beard Specifications</Text>

          {renderPillSelector(
            'FADE ARCHITECTURE',
            FADE_OPTIONS,
            fadeType,
            setFadeType
          )}
          {renderPillSelector(
            'SIDE GUARD PROGRESSION',
            GUARD_OPTIONS,
            guardSize,
            setGuardSize
          )}
          {renderPillSelector(
            'TOP SCISSOR STYLE',
            TOP_OPTIONS,
            topStyle,
            setTopStyle
          )}
          {renderPillSelector(
            'BEARD & RAZOR FINISH',
            BEARD_OPTIONS,
            beardStyle,
            setBeardStyle
          )}
          {renderPillSelector(
            'CRAFT LOUNGE POUR',
            BEVERAGE_OPTIONS,
            beveragePref,
            setBeveragePref
          )}

          <View style={styles.selectorGroup}>
            <Text style={styles.fieldLabel}>CUSTOM NOTES FOR BARBER</Text>
            <TextInput
              style={styles.notesArea}
              multiline
              numberOfLines={3}
              value={notes}
              onChangeText={setNotes}
              placeholder="Cowlicks, preferred pomade, towel temperature..."
              placeholderTextColor={COLORS.outline}
            />
          </View>
        </View>

        {/* Patron Profile Details */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Patron Contact Details</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>FULL NAME</Text>
            <TextInput
              style={styles.inputField}
              value={name}
              onChangeText={setName}
              placeholderTextColor={COLORS.outline}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>MOBILE PHONE</Text>
            <TextInput
              style={styles.inputField}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={COLORS.outline}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
            <TextInput
              style={styles.inputField}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.outline}
            />
          </View>
        </View>
      </ScrollView>

      {/* Sticky Save Footer */}
      <View style={styles.stickyFooter}>
        <GoldButton
          label={saving ? 'Syncing to Cloud...' : 'Save Blueprint to Studio'}
          icon="verified"
          iconPosition="left"
          disabled={saving}
          onPress={handleSave}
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
    paddingTop: 14,
    paddingBottom: 110,
    gap: 18,
  },
  previewCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  previewKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  previewSummary: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 2,
  },
  previewSub: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  sectionCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 16,
    gap: 16,
  },
  sectionTitle: {
    ...TYPOGRAPHY.headlineSm,
    color: COLORS.onSurface,
  },
  selectorGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.onSurfaceVariant,
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choicePill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  choicePillActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  choicePillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  choicePillTextActive: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  notesArea: {
    minHeight: 84,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerLowest,
    padding: 12,
    color: COLORS.onSurface,
    fontSize: 13,
    lineHeight: 19,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#2e2d2d',
  },
  inputGroup: {
    gap: 6,
  },
  inputField: {
    height: 46,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerLowest,
    paddingHorizontal: 14,
    color: COLORS.onSurface,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#2e2d2d',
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
  },
});
