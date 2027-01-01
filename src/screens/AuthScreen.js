import React, { useState } from 'react';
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
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { GoldButton, SecondaryButton } from '../components/ObsidianUI';
import { useMobile } from '../context/MobileContext';

export default function AuthScreen() {
  const {
    setAppStage,
    signInWithEmail,
    signUpWithEmail,
    signInAsVipGuest,
    requestPasswordReset,
  } = useMobile();

  const [mode, setMode] = useState('signin'); // 'signin' | 'register'
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async () => {
    setErrorMsg('');
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }
    if (mode === 'register' && fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name to create your VIP profile.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'register') {
        await signUpWithEmail({
          name: fullName.trim(),
          email: cleanEmail,
          password,
          phone: phone.trim(),
        });
      } else {
        await signInWithEmail({ email: cleanEmail, password });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Could not complete sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg('');
    if (!email.trim()) {
      setErrorMsg('Enter your account email above to receive a reset link.');
      return;
    }
    setSubmitting(true);
    try {
      await requestPasswordReset(email.trim());
    } catch (err) {
      setErrorMsg(err.message || 'Could not send reset email.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVipGuest = async () => {
    setErrorMsg('');
    setGuestLoading(true);
    try {
      await signInAsVipGuest();
    } catch (err) {
      setErrorMsg(err.message || 'Could not start VIP guest session.');
    } finally {
      setGuestLoading(false);
    }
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
            onPress={() => setAppStage('onboarding')}
          >
            <MaterialIcons
              name="arrow-back"
              size={20}
              color={COLORS.onSurface}
            />
          </TouchableOpacity>

          <View style={styles.stepPill}>
            <MaterialIcons name="lock" size={12} color={COLORS.primary} />
            <Text style={styles.stepPillText}>FIREBASE VIP AUTH</Text>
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
            {mode === 'signin' ? 'Welcome Back, Patron' : 'Claim Your VIP Profile'}
          </Text>
          <Text style={styles.subheadline}>
            {mode === 'signin'
              ? 'Sign in with your BlackLine email to sync appointments, barber formula, and express QR pass.'
              : 'Create your live Firebase patron account to lock chairs and store your personal grooming blueprint.'}
          </Text>
        </View>

        {/* Auth Form Card */}
        <View style={styles.formCard}>
          {/* Sign In / Register Switch */}
          <View style={styles.segmentedBar}>
            <TouchableOpacity
              style={[
                styles.segmentBtn,
                mode === 'signin' && styles.segmentBtnActive,
              ]}
              onPress={() => {
                setMode('signin');
                setErrorMsg('');
              }}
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
              onPress={() => {
                setMode('register');
                setErrorMsg('');
              }}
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

          {/* Error Banner */}
          {errorMsg ? (
            <View style={styles.errorBanner}>
              <MaterialIcons
                name="error-outline"
                size={16}
                color={COLORS.error}
              />
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          ) : null}

          {/* Full Name & Phone (New Member only) */}
          {mode === 'register' && (
            <>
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
                    autoCapitalize="words"
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>MOBILE NUMBER (OPTIONAL)</Text>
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
            </>
          )}

          {/* Email */}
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
                autoCorrect={false}
                placeholder="you@blacklinevip.com"
                placeholderTextColor={COLORS.outline}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.fieldLabel}>PASSWORD</Text>
              {mode === 'signin' && (
                <TouchableOpacity
                  onPress={handleForgotPassword}
                  disabled={submitting}
                >
                  <Text style={styles.forgotLink}>Forgot Password?</Text>
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.inputBox}>
              <MaterialIcons
                name="lock-outline"
                size={18}
                color={COLORS.primary}
              />
              <TextInput
                style={styles.textInput}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                placeholder="Minimum 6 characters"
                placeholderTextColor={COLORS.outline}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <MaterialIcons
                  name={showPassword ? 'visibility-off' : 'visibility'}
                  size={19}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>
          </View>

          {submitting ? (
            <View style={styles.loadingBtn}>
              <ActivityIndicator color={COLORS.onPrimaryFixed} />
              <Text style={styles.loadingBtnText}>
                {mode === 'register'
                  ? 'Creating VIP Profile...'
                  : 'Signing In...'}
              </Text>
            </View>
          ) : (
            <GoldButton
              label={
                mode === 'register'
                  ? 'Create VIP Account'
                  : 'Sign In to Studio'
              }
              icon="arrow-forward"
              onPress={handleSubmit}
            />
          )}

          <View style={styles.policyRow}>
            <MaterialIcons
              name="verified-user"
              size={15}
              color={COLORS.primary}
            />
            <Text style={styles.policyText}>
              Secured by Firebase Auth • Real-time Firestore profile sync
            </Text>
          </View>
        </View>

        {/* Instant Anonymous VIP Access */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerLabel}>INSTANT GUEST ACCESS</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          style={styles.vipQuickCard}
          activeOpacity={0.88}
          onPress={handleVipGuest}
          disabled={guestLoading || submitting}
        >
          <Image
            source={{ uri: MOBILE_ASSETS.profileAvatar }}
            style={styles.vipAvatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.vipQuickKicker}>FIREBASE ANONYMOUS VIP</Text>
            <Text style={styles.vipQuickName}>Continue as VIP Guest</Text>
            <Text style={styles.vipQuickSub}>
              Instant live session • Full booking &amp; formula sync
            </Text>
          </View>
          <View style={styles.vipArrowCircle}>
            {guestLoading ? (
              <ActivityIndicator size="small" color={COLORS.onPrimaryFixed} />
            ) : (
              <MaterialIcons
                name="arrow-forward"
                size={18}
                color={COLORS.onPrimaryFixed}
              />
            )}
          </View>
        </TouchableOpacity>

        <SecondaryButton
          label="Browse Studio Menu Offline"
          icon="content-cut"
          onPress={() => setAppStage('main')}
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
    gap: 15,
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
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(147, 0, 10, 0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255, 180, 171, 0.35)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.error,
    lineHeight: 17,
  },
  fieldGroup: {
    gap: 6,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.onSurfaceVariant,
  },
  forgotLink: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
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
  loadingBtn: {
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    opacity: 0.85,
  },
  loadingBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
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
