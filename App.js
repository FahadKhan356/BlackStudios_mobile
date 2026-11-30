import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Modal,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from './src/theme/obsidianTheme';
import { MOBILE_ASSETS } from './src/data/mobileData';
import { MobileProvider, useMobile } from './src/context/MobileContext';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import BookAppointmentScreen from './src/screens/BookAppointmentScreen';
import AppointmentsScreen from './src/screens/AppointmentsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const SCREEN_TITLES = {
  home: 'Home',
  services: 'Services',
  'book-appointment': 'Book Appointment',
  appointments: 'Appointments',
  profile: 'VIP Profile',
};

function MobileAppShell() {
  const {
    activeTab,
    setActiveTab,
    toast,
    qrPassModalOpen,
    setQrPassModalOpen,
  } = useMobile();

  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const renderScreen = () => {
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

  return (
    <SafeAreaView style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.surface} />

      {/* FIXED TOP STUDIO HEADER */}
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
            <Text style={styles.screenTitle}>
              {SCREEN_TITLES[activeTab] || 'Home'}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => setNotificationsOpen(true)}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="notifications-none"
              size={22}
              color={COLORS.onSurfaceVariant}
            />
            <View style={styles.notifDot} />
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

      {/* ACTIVE SCREEN BODY */}
      <View style={styles.mainContent}>{renderScreen()}</View>

      {/* TOAST FEEDBACK BANNER */}
      {toast && (
        <View style={styles.toastBanner}>
          <MaterialIcons
            name={toast.icon || 'check-circle'}
            size={18}
            color={COLORS.primary}
          />
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}

      {/* BOTTOM NAVIGATION BAR */}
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
              activeTab === 'home' ? COLORS.primary : COLORS.onSurfaceVariant
            }
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'home' && styles.navLabelActive,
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
              activeTab === 'services'
                ? COLORS.primary
                : COLORS.onSurfaceVariant
            }
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'services' && styles.navLabelActive,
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
              activeTab === 'appointments'
                ? COLORS.primary
                : COLORS.onSurfaceVariant
            }
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'appointments' && styles.navLabelActive,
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
              activeTab === 'profile'
                ? COLORS.primary
                : COLORS.onSurfaceVariant
            }
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'profile' && styles.navLabelActive,
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>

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
              <Text style={styles.qrCodeRef}>#BLS-8492 • TIER I VIP</Text>
            </View>

            <View style={styles.passMeta}>
              <Text style={styles.passPatron}>Marcus Johnson</Text>
              <Text style={styles.passDetail}>
                Tomorrow, Oct 14 • 11:00 AM with Mateo Cruz
              </Text>
              <Text style={styles.passLocation}>
                1214 Babcock Rd, Studio 4B • San Antonio, TX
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

      {/* NOTIFICATIONS DRAWER MODAL */}
      <Modal
        visible={notificationsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNotificationsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalKicker}>STUDIO NOTIFICATIONS</Text>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setNotificationsOpen(false)}
              >
                <MaterialIcons
                  name="close"
                  size={18}
                  color={COLORS.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.notifItem}>
              <MaterialIcons
                name="verified"
                size={20}
                color={COLORS.primary}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.notifTitle}>
                  Chair Confirmed with Mateo Cruz
                </Text>
                <Text style={styles.notifBody}>
                  Tomorrow at 11:00 AM • Complimentary espresso bar opens 15m
                  prior.
                </Text>
              </View>
            </View>

            <View style={styles.notifItem}>
              <MaterialIcons name="bolt" size={20} color={COLORS.primary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.notifTitle}>
                  VIP Priority Slot Available
                </Text>
                <Text style={styles.notifBody}>
                  Mateo Cruz has an open 2:30 PM slot today at 1214 Babcock Rd.
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.modalPrimaryBtn}
              onPress={() => setNotificationsOpen(false)}
            >
              <Text style={styles.modalPrimaryBtnText}>Dismiss</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <MobileProvider>
      <MobileAppShell />
    </MobileProvider>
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
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 10,
    padding: 12,
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  notifBody: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 17,
  },
});
