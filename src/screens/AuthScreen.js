import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { GoldButton, SecondaryButton } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

export default function AuthScreen() {
  const { setAppStage, userProfile, updateUserProfile, showToast } =
    useMobile();

  const [mode, setMode] = useState('signin'); // 'signin' | 'register'
  const [method, setMethod] = useState('phone'); // 'phone' | 'email'
  const [step, setStep] = useState('input'); // 'input' | 'otp'
  const [fullName, setFullName] = useState(userProfile.name);
  const [phone, setPhone] = useState('(210) 555-8291');
  const [email, setEmail] = useState('marcus.j@blacklinevip.com');
  const [otpDigits, setOtpDigits] = useState(['4', '8', '2', '9']);
  const [focusedDigit, setFocusedDigit] = useState(0);

  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const targetDestination = method === 'phone' ? `+1 ${phone}` : email;

  const handleSendCode = () => {
    setStep('otp');
    showToast(`Verification code sent to ${targetDestination}`, 'sms');
  };

  const handleDigitChange = (index, val) => {
    const clean = val.replace(/[^0-9]/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (clean && index < 3 && otpRefs[index + 1].current) {
      otpRefs[index + 1].current.focus();
    }
  };

  const handleVerify = () => {
    if (mode === 'register' && fullName.trim()) {
      updateUserProfile({ name: fullName.trim(), phone, email });
    }
    setAppStage('main');
    showToast(`Welcome to BlackLine Studios, ${userProfile.firstName}`, 'verified');
  };

  const handleVipPreview = () => {
    setAppStage('main');
    showToast('Signed in as Marcus Johnson • Tier I VIP', 'verified');
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Navigation Row */}
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.backCircle}
            activeOpacity={0.8}
            onPress={() => {
              if (step === 'otp') {
                setStep('input');
              } else {
                setAppStage('onboarding');
              }
            }}
          >
            <MaterialIcons
              name="arrow-back"
              size={20}
              color={COLORS.onSurface}
            />
          </TouchableOpacity>

          <View style={styles.stepPill}>
            <MaterialIcons name="lock" size={12} color={COLORS.primary} />
            <Text style={styles.stepPillText}>
              {step === 'input' ? 'MEMBER ACCESS' : '2-STEP VERIFICATION'}
            </Text>
          </View>
        </View>

        {/* Brand Emblem & Headline */}
        <View style={styles.brandHero}>
          <View style={styles.logoFrame}>
            <Image
              source={{ uri: MOBILE_ASSETS.logo }}
              style={styles.logoImg}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.kicker}>BLACKLINE STUDIOS • SAN ANTONIO</Text>
          <Text style={styles.headline}>
            {step === 'otp'
              ? 'Enter Verification Code'
              : mode === 'signin'
              ? 'Welcome Back, Patron'
              : 'Claim Your VIP Profile'}
          </Text>
          <Text style={styles.subheadline}>
            {step === 'otp'
              ? `We sent a 4-digit studio access code to ${targetDestination}.`
              : mode === 'signin'
              ? 'Sign in to access your chair reservations, saved barber formula, and express QR pass.'
              : 'Create your BlackLine profile to save your cut blueprint and unlock Tier I lounge perks.'}
          </Text>
        </View>

        {step === 'input' ? (
          <View style={styles.formCard}>
            {/* Sign In / Register Switch */}
            <View style={styles.segmentedBar}>
              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  mode === 'signin' && styles.segmentBtnActive,
                ]}
                onPress={() => setMode('signin')}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.segmentText,
                    mode === 'signin' && styles.segmentTextActive,
                  ]}
                >
                  Sign In
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  mode === 'register' && styles.segmentBtnActive,
                ]}
                onPress={() => setMode('register')}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.segmentText,
                    mode === 'register' && styles.segmentTextActive,
                  ]}
                >
                  New Member
                </Text>
              </TouchableOpacity>
            </View>

            {/* Full Name (New Member only) */}
            {mode === 'register' && (
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>FULL NAME</Text>
                <View style={styles.inputBox}>
                  <MaterialIcons
                    name="person-outline"
                    size={19}
                    color={COLORS.primary}
                  />
                  <TextInput
                    style={styles.textInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Marcus Johnson"
                    placeholderTextColor={COLORS.outline}
                  />
                </View>
              </View>
            )}

            {/* Phone vs Email Selector */}
            <View style={styles.methodPills}>
              <TouchableOpacity
                style={[
                  styles.methodChip,
                  method === 'phone' && styles.methodChipActive,
                ]}
                onPress={() => setMethod('phone')}
              >
                <MaterialIcons
                  name="smartphone"
                  size={15}
                  color={
                    method === 'phone'
                      ? COLORS.onPrimaryFixed
                      : COLORS.onSurfaceVariant
                  }
                />
                <Text
                  style={[
                    styles.methodChipText,
                    method === 'phone' && styles.methodChipTextActive,
                  ]}
                >
                  Mobile SMS
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.methodChip,
                  method === 'email' && styles.methodChipActive,
                ]}
                onPress={() => setMethod('email')}
              >
                <MaterialIcons
                  name="mail-outline"
                  size={15}
                  color={
                    method === 'email'
                      ? COLORS.onPrimaryFixed
                      : COLORS.onSurfaceVariant
                  }
                />
                <Text
                  style={[
                    styles.methodChipText,
                    method === 'email' && styles.methodChipTextActive,
                  ]}
                >
                  Email Address
                </Text>
              </TouchableOpacity>
            </View>

            {/* Primary Contact Input */}
            {method === 'phone' ? (
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>MOBILE NUMBER</Text>
                <View style={styles.inputBox}>
                  <Text style={styles.countryPrefix}>US +1</Text>
                  <View style={styles.prefixDivider} />
                  <TextInput
                    style={styles.textInput}
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    placeholder="(210) 555-8291"
                    placeholderTextColor={COLORS.outline}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
                <View style={styles.inputBox}>
                  <MaterialIcons
                    name="alternate-email"
                    size={18}
                    color={COLORS.primary}
                  />
                  <TextInput
                    style={styles.textInput}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholder="you@domain.com"
                    placeholderTextColor={COLORS.outline}
                  />
                </View>
              </View>
            )}

            <GoldButton
              label="Send 4-Digit Access Code"
              icon="arrow-forward"
              onPress={handleSendCode}
            />

            <View style={styles.policyRow}>
              <MaterialIcons
                name="verified-user"
                size={15}
                color={COLORS.primary}
              />
              <Text style={styles.policyText}>
                Passwordless luxury access • No spam, chair reminders only
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.formCard}>
            {/* OTP Digit Grid */}
            <View style={styles.otpHeaderRow}>
              <Text style={styles.fieldLabel}>4-DIGIT STUDIO CODE</Text>
              <TouchableOpacity onPress={() => setStep('input')}>
                <Text style={styles.changeLink}>Change Contact</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.otpRow}>
              {otpDigits.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={otpRefs[idx]}
                  style={[
                    styles.otpCell,
                    focusedDigit === idx && styles.otpCellFocused,
                    digit ? styles.otpCellFilled : null,
                  ]}
                  value={digit}
                  onFocus={() => setFocusedDigit(idx)}
                  onChangeText={(val) => handleDigitChange(idx, val)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectionColor={COLORS.primary}
                />
              ))}
            </View>

            <View style={styles.otpMetaRow}>
              <TouchableOpacity
                style={styles.demoChip}
                onPress={() => {
                  setOtpDigits(['4', '8', '2', '9']);
                  showToast('Demo VIP code 4829 applied');
                }}
              >
                <MaterialIcons name="bolt" size={14} color={COLORS.primary} />
                <Text style={styles.demoChipText}>Auto-fill VIP Code</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => showToast(`New code sent to ${targetDestination}`)}
              >
                <Text style={styles.resendText}>Resend Code</Text>
              </TouchableOpacity>
            </View>

            <GoldButton
              label="Verify & Enter Studio"
              icon="verified"
              iconPosition="left"
              onPress={handleVerify}
            />
          </View>
        )}

        {/* Instant VIP Preview Section */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerLabel}>INSTANT ACCESS</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          style={styles.vipQuickCard}
          activeOpacity={0.88}
          onPress={handleVipPreview}
        >
          <Image
            source={{ uri: MOBILE_ASSETS.profileAvatar }}
            style={styles.vipAvatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.vipQuickKicker}>TIER I FOUNDING VIP</Text>
            <Text style={styles.vipQuickName}>Continue as Marcus Johnson</Text>
            <Text style={styles.vipQuickSub}>
              14 Visits • Mateo Cruz Formula Saved
            </Text>
          </View>
          <View style={styles.vipArrowCircle}>
            <MaterialIcons
              name="arrow-forward"
              size={18}
              color={COLORS.onPrimaryFixed}
            />
          </View>
        </TouchableOpacity>

        <SecondaryButton
          label="Explore Studio Menu as Guest"
          icon="content-cut"
          onPress={() => {
            setAppStage('main');
            showToast('Browsing BlackLine Studios');
          }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 36,
    gap: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerLow,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  stepPillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  brandHero: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  logoFrame: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
    marginBottom: 4,
  },
  logoImg: {
    width: 40,
    height: 40,
  },
  kicker: {
    ...TYPOGRAPHY.labelSm,
    color: COLORS.primary,
  },
  headline: {
    ...TYPOGRAPHY.headlineLgMobile,
    color: COLORS.onSurface,
    textAlign: 'center',
  },
  subheadline: {
    ...TYPOGRAPHY.bodyMd,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    maxWidth: 320,
  },
  formCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: 18,
    gap: 16,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  segmentedBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceContainerLowest,
    padding: 4,
    borderRadius: RADIUS.md,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  segmentTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  methodPills: {
    flexDirection: 'row',
    gap: 8,
  },
  methodChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerLow,
  },
  methodChipActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  methodChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  methodChipTextActive: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.onSurfaceVariant,
  },
  inputBox: {
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerLowest,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#2e2d2d',
  },
  countryPrefix: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  prefixDivider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  textInput: {
    flex: 1,
    color: COLORS.onSurface,
    fontSize: 15,
    fontWeight: '500',
    height: '100%',
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  policyText: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  otpHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  changeLink: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  otpCell: {
    flex: 1,
    height: 60,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: 1.5,
    borderColor: '#2e2d2d',
    color: COLORS.onSurface,
    fontSize: 24,
    fontWeight: '700',
  },
  otpCellFocused: {
    borderColor: COLORS.primary,
  },
  otpCellFilled: {
    borderColor: COLORS.brassBorder,
    color: COLORS.primary,
  },
  otpMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  demoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  demoChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
  },
  resendText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  dividerLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.outline,
  },
  vipQuickCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.brassBorder,
  },
  vipAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  vipQuickKicker: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  vipQuickName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginTop: 1,
  },
  vipQuickSub: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
    marginTop: 1,
  },
  vipArrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
