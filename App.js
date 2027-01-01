import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  HankenGrotesk_400Regular,
  HankenGrotesk_500Medium,
  HankenGrotesk_600SemiBold,
  HankenGrotesk_700Bold,
} from '@expo-google-fonts/hanken-grotesk';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from './src/theme/obsidianTheme';
import { MOBILE_ASSETS } from './src/data/mobileData';
import { MobileProvider, useMobile } from './src/context/MobileContext';

// End-to-end screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import BookAppointmentScreen from './src/screens/BookAppointmentScreen';
import BookingSuccessScreen from './src/screens/BookingSuccessScreen';
import AppointmentsScreen from './src/screens/AppointmentsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import BarberDetailScreen from './src/screens/BarberDetailScreen';
import ServiceDetailScreen from './src/screens/ServiceDetailScreen';
import LookbookScreen from './src/screens/LookbookScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import LoyaltyScreen from './src/screens/LoyaltyScreen';
import BarberFormulaScreen from './src/screens/BarberFormulaScreen';
import StudioLocationScreen from './src/screens/StudioLocationScreen';

const SCREEN_TITLES = {
  home: 'Home',
  services: 'Services',
  'book-appointment': 'Book Appointment',
  appointments: 'Appointments',
  profile: 'VIP Profile',
};

const FULLSCREEN_STACK_ROUTES = new Set([
  'barber-detail',
  'service-detail',
  'lookbook',
  'notifications',
  'loyalty',
  'barber-formula',
  'studio-location',
]);

function MobileAppShell() {
  const {
    appStage,
    activeTab,
    setActiveTab,
    currentPushedScreen,
    navigateTo,
    unreadCount,
    userProfile,
    studioInfo,
    appointments,
    toast,
    qrPassModalOpen,
    setQrPassModalOpen,
  } = useMobile();

  const nextVisit = appointments.upcoming[0];

  const renderToast = () =>
    toast ? (
      <View style={styles.toastBanner}>
        <MaterialIcons
          name={toast.icon || 'check-circle'}
          size={18}
          color={COLORS.primary}
        />
        <Text style={styles.toastText}>{toast.message}</Text>
      </View>
    ) : null;

  // Stage 1: Splash & Luxury Onboarding
  if (appStage === 'onboarding') {
    return (
      <SafeAreaView style={styles.safeRoot} edges={['top', 'bottom']}>
        <StatusBar style="light" backgroundColor={COLORS.surface} />
        <OnboardingScreen />
        {renderToast()}
      </SafeAreaView>
    );
  }

  // Stage 2: Sign In & OTP Auth
  if (appStage === 'auth') {
    return (
      <SafeAreaView style={styles.safeRoot} edges={['top', 'bottom']}>
        <StatusBar style="light" backgroundColor={COLORS.surface} />
        <AuthScreen />
        {renderToast()}
      </SafeAreaView>
    );
  }

  // Stage 3: Main Studio App Shell + Detail Screen Stack
  const pushedName = currentPushedScreen?.name || null;
  const pushedParams = currentPushedScreen?.params || {};
  const isFullScreenDetail = pushedName && FULLSCREEN_STACK_ROUTES.has(pushedName);

  const renderMainBody = () => {
    if (pushedName) {
      switch (pushedName) {
        case 'booking-success':
          return <BookingSuccessScreen booking={pushedParams.booking} />;
        case 'barber-detail':
          return <BarberDetailScreen barberId={pushedParams.barberId} />;
        case 'service-detail':
          return <ServiceDetailScreen serviceId={pushedParams.serviceId} />;
        case 'lookbook':
          return <LookbookScreen />;
        case 'notifications':
          return <NotificationsScreen />;
        case 'loyalty':
          return <LoyaltyScreen />;
        case 'barber-formula':
          return <BarberFormulaScreen />;
        case 'studio-location':
          return <StudioLocationScreen />;
        default:
          break;
      }
    }

    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'services':
        return <ServicesScreen />;
      case 'book-appointment':
        return <BookAppointmentScreen />;
      case 'appointments':
        return <AppointmentsScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const headerTitle =
    pushedName === 'booking-success'
      ? 'Booking Confirmed'
      : SCREEN_TITLES[activeTab] || 'Home';

  return (
    <SafeAreaView style={styles.safeRoot} edges={['top', 'bottom']}>
      <StatusBar style="light" backgroundColor={COLORS.surface} />

      {/* FIXED TOP STUDIO HEADER (hidden on full-screen pushed sub-views that render ScreenSubHeader) */}
      {!isFullScreenDetail && (
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerLeft}
            activeOpacity={0.85}
            onPress={() => setActiveTab('home')}
          >
            <Image
              source={{ uri: MOBILE_ASSETS.logo }}
              style={styles.logo}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.brandSup}>BLACKLINE STUDIOS</Text>
              <Text style={styles.screenTitle}>{headerTitle}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => navigateTo('notifications')}
              activeOpacity={0.8}
            >
              <MaterialIcons
                name="notifications-none"
                size={22}
                color={COLORS.onSurfaceVariant}
              />
              {unreadCount > 0 && <View style={styles.notifDot} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() => setActiveTab('profile')}
              activeOpacity={0.8}
            >
              <Image
                source={{ uri: MOBILE_ASSETS.profileAvatar }}
                style={styles.profileAvatar}
              />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ACTIVE SCREEN BODY */}
      <View style={styles.mainContent}>{renderMainBody()}</View>

      {/* TOAST FEEDBACK BANNER */}
      {renderToast()}

      {/* BOTTOM NAVIGATION BAR */}
      {!isFullScreenDetail && (
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab('home')}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="home"
              size={24}
              color={
                !pushedName && activeTab === 'home'
                  ? COLORS.primary
                  : COLORS.onSurfaceVariant
              }
            />
            <Text
              style={[
                styles.navLabel,
                !pushedName && activeTab === 'home' && styles.navLabelActive,
              ]}
            >
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab('services')}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="content-cut"
              size={23}
              color={
                !pushedName && activeTab === 'services'
                  ? COLORS.primary
                  : COLORS.onSurfaceVariant
              }
            />
            <Text
              style={[
                styles.navLabel,
                !pushedName && activeTab === 'services' && styles.navLabelActive,
              ]}
            >
              Services
            </Text>
          </TouchableOpacity>

          {/* Floating Center Book Button */}
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab('book-appointment')}
            activeOpacity={0.85}
          >
            <View style={styles.centerBookCircle}>
              <MaterialIcons
                name="event-available"
                size={23}
                color={COLORS.onPrimaryFixed}
              />
            </View>
            <Text style={[styles.navLabel, { color: COLORS.primary }]}>
              Book
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab('appointments')}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="calendar-today"
              size={22}
              color={
                !pushedName && activeTab === 'appointments'
                  ? COLORS.primary
                  : COLORS.onSurfaceVariant
              }
            />
            <Text
              style={[
                styles.navLabel,
                !pushedName &&
                  activeTab === 'appointments' &&
                  styles.navLabelActive,
              ]}
            >
              Appts
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab('profile')}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="person"
              size={24}
              color={
                !pushedName && activeTab === 'profile'
                  ? COLORS.primary
                  : COLORS.onSurfaceVariant
              }
            />
            <Text
              style={[
                styles.navLabel,
                !pushedName && activeTab === 'profile' && styles.navLabelActive,
              ]}
            >
              Profile
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* DIGITAL QR PASS MODAL */}
      <Modal
        visible={qrPassModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setQrPassModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalKicker}>
                BLACKLINE EXPRESS CHECK-IN PASS
              </Text>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setQrPassModalOpen(false)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.qrBox}>
              <MaterialIcons
                name="qr-code-2"
                size={150}
                color={COLORS.primary}
              />
              <Text style={styles.qrCodeRef}>
                {nextVisit?.refCode || userProfile.memberCode || 'VIP PASS'} •{' '}
                {userProfile.tier}
              </Text>
            </View>

            <View style={styles.passMeta}>
              <Text style={styles.passPatron}>
                {userProfile.name || 'BlackLine Patron'}
              </Text>
              <Text style={styles.passDetail}>
                {nextVisit
                  ? `${nextVisit.dateTimeText} with ${nextVisit.barberName}`
                  : 'Ready for express studio check-in'}
              </Text>
              <Text style={styles.passLocation}>
                {studioInfo
                  ? `${studioInfo.address} • ${studioInfo.city}, ${studioInfo.state}`
                  : 'BlackLine Studios Flagship'}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.modalPrimaryBtn}
              onPress={() => setQrPassModalOpen(false)}
            >
              <Text style={styles.modalPrimaryBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export default function App() {
  useFonts({
    HankenGrotesk_400Regular,
    HankenGrotesk_500Medium,
    HankenGrotesk_600SemiBold,
    HankenGrotesk_700Bold,
  });

  return (
    <SafeAreaProvider>
      <MobileProvider>
        <MobileAppShell />
      </MobileProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeRoot: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  header: {
    height: 64,
    paddingHorizontal: 16,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#201f1f',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 32,
    height: 32,
  },
  brandSup: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: COLORS.primary,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  profileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(236, 191, 132, 0.45)',
  },
  mainContent: {
    flex: 1,
  },
  bottomNav: {
    height: 68,
    backgroundColor: '#161616',
    borderTopWidth: 1,
    borderTopColor: '#262625',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  navLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  centerBookCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -18,
    shadowColor: '#C59B63',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  toastBanner: {
    position: 'absolute',
    top: 74,
    alignSelf: 'center',
    backgroundColor: COLORS.surfaceBright,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(236, 191, 132, 0.35)',
    zIndex: 99,
  },
  toastText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.82)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  qrCodeRef: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: COLORS.primary,
  },
  passMeta: {
    alignItems: 'center',
    gap: 3,
  },
  passPatron: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  passDetail: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  passLocation: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  modalPrimaryBtn: {
    height: 46,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalPrimaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
});
