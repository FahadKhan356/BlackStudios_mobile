import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Linking,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/obsidianTheme';
import { MOBILE_ASSETS } from '../data/mobileData';
import { useMobile } from '../context/MobileContext';

export default function HomeScreen() {
  const {
    setActiveTab,
    navigateTo,
    quickBookService,
    quickBookBarber,
    setQrPassModalOpen,
    userProfile,
    loyaltyPoints,
    appointments,
    catalogLoading,
    studioInfo,
    barbers,
    services,
    lookbookItems,
    showToast,
  } = useMobile();

  const nextUpcoming = appointments?.upcoming?.[0] || null;
  const featuredBarber = barbers[0] || null;

  const signatureServices = services.filter((s) => s.isSignature);
  const homeServicesList =
    signatureServices.length > 0 ? signatureServices : services.slice(0, 4);
  const featuredCuts = lookbookItems.filter((c) => c.isFeatured);
  const homeGalleryList =
    featuredCuts.length > 0 ? featuredCuts : lookbookItems.slice(0, 4);

  const [selectedGalleryCut, setSelectedGalleryCut] = useState(null);

  const studioAddress = studioInfo
    ? `${studioInfo.address}, ${studioInfo.city}, ${studioInfo.state} ${studioInfo.zip}`
    : '1214 Babcock Rd, San Antonio, TX 78201';
  const studioPhone = studioInfo?.phone || '(210) 555-0198';

  const openGoogleMaps = () => {
    Linking.openURL(
      `https://maps.google.com/?q=${encodeURIComponent(studioAddress)}`
    ).catch(() => showToast('Opening studio directions in Maps'));
  };

  const callStudio = () => {
    const digits = studioPhone.replace(/[^0-9]/g, '');
    Linking.openURL(`tel:${digits}`).catch(() =>
      showToast(`Calling ${studioPhone}`)
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Welcome & Status Section */}
      <View style={styles.welcomeRow}>
        <View style={styles.welcomeLeft}>
          <View style={styles.memberBadgeRow}>
            <View style={styles.pulseDot} />
            <Text style={styles.memberTierText}>
              BLACKLINE MEMBER • TIER I
            </Text>
          </View>
          <Text style={styles.welcomeHeadline}>
            Good morning, {userProfile.firstName}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.verifiedCircle}
          onPress={() => navigateTo('loyalty')}
          activeOpacity={0.8}
        >
          <MaterialIcons name="verified" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* VIP Loyalty Quick Strip */}
      <TouchableOpacity
        style={styles.loyaltyStrip}
        activeOpacity={0.88}
        onPress={() => navigateTo('loyalty')}
      >
        <View style={styles.loyaltyStripLeft}>
          <MaterialIcons
            name="workspace-premium"
            size={18}
            color={COLORS.primary}
          />
          <Text style={styles.loyaltyStripText}>
            {loyaltyPoints} Obsidian Pts • Tier I VIP Perks
          </Text>
        </View>
        <MaterialIcons
          name="chevron-right"
          size={18}
          color={COLORS.primary}
        />
      </TouchableOpacity>

      {/* Primary Instant Booking Opportunity Card */}
      <View style={styles.instantCard}>
        <View style={styles.instantTopRow}>
          <View style={styles.quickReschedulePill}>
            <MaterialIcons name="bolt" size={16} color={COLORS.primary} />
            <Text style={styles.quickRescheduleText}>Quick Reschedule</Text>
          </View>
          <Text style={styles.earliestLabel}>EARLIEST SLOT TODAY</Text>
        </View>

        <View style={styles.instantMid}>
          <Text style={styles.instantTitle}>Book Your Next Cut</Text>
          <View style={styles.instantTimeRow}>
            <MaterialIcons name="schedule" size={16} color={COLORS.primary} />
            <Text style={styles.instantTimeSub}>
              {featuredBarber ? (
                <>
                  Live availability with{' '}
                  <Text style={styles.instantBarberHighlight}>
                    {featuredBarber.name}
                  </Text>
                </>
              ) : (
                'Check live specialist chair openings'
              )}
            </Text>
          </View>
        </View>

        <View style={styles.instantActionRow}>
          <TouchableOpacity
            style={styles.claimSlotBtn}
            activeOpacity={0.85}
            onPress={() =>
              featuredBarber
                ? quickBookBarber(featuredBarber.id, '02:00 PM')
                : setActiveTab('book-appointment')
            }
          >
            <Text style={styles.claimSlotBtnText}>Claim Slot</Text>
            <MaterialIcons
              name="arrow-forward"
              size={19}
              color={COLORS.onPrimaryFixed}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.otherTimesBtn}
            activeOpacity={0.8}
            onPress={() => setActiveTab('book-appointment')}
          >
            <Text style={styles.otherTimesBtnText}>Other Times</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirmed Upcoming Appointment Reminder */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeaderMini}>
          <Text style={styles.sectionLabelCaps}>YOUR NEXT VISIT</Text>
          <View style={styles.inHoursRow}>
            <View style={styles.smallDot} />
            <Text style={styles.inHoursText}>
              {nextUpcoming ? nextUpcoming.timingBadge : 'Ready to Book'}
            </Text>
          </View>
        </View>

        <View style={styles.nextVisitCard}>
          <View style={styles.nextVisitTop}>
            <View style={styles.nextVisitInfoRow}>
              <View style={styles.scissorsBox}>
                <MaterialIcons
                  name="content-cut"
                  size={24}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.nextVisitTitles}>
                <Text style={styles.nextVisitService} numberOfLines={1}>
                  {nextUpcoming
                    ? nextUpcoming.serviceTitle
                    : 'No Upcoming Chair Reserved'}
                </Text>
                <View style={styles.nextVisitBarberRow}>
                  <MaterialIcons
                    name="person"
                    size={15}
                    color={COLORS.primary}
                  />
                  <Text style={styles.nextVisitBarberText}>
                    {nextUpcoming
                      ? `${nextUpcoming.barberName} (${nextUpcoming.barberRole})`
                      : 'Tap Book to claim your next chair'}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.confirmedBadge}>
              <Text style={styles.confirmedBadgeText}>
                {nextUpcoming ? nextUpcoming.status : 'Open'}
              </Text>
            </View>
          </View>

          <View style={styles.nextVisitBottomBar}>
            <View style={styles.nextVisitDateLeft}>
              <MaterialIcons
                name="calendar-today"
                size={19}
                color={COLORS.primary}
              />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.nextVisitDateTitle}>
                  {nextUpcoming ? nextUpcoming.timingBadge : 'Ready Anytime'}
                </Text>
                <Text style={styles.nextVisitDateSub}>
                  {nextUpcoming
                    ? nextUpcoming.dateTimeText
                    : '1214 Babcock Rd • San Antonio'}
                </Text>
              </View>
            </View>

            <View style={styles.nextVisitActions}>
              <TouchableOpacity
                style={styles.passBtn}
                onPress={() => setQrPassModalOpen(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.passBtnText}>Pass</Text>
                <MaterialIcons
                  name="qr-code-2"
                  size={16}
                  color={COLORS.onSurface}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.directionsIconBtn}
                onPress={openGoogleMaps}
                activeOpacity={0.8}
              >
                <MaterialIcons
                  name="near-me"
                  size={18}
                  color={COLORS.onSurface}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Featured Master Barbers */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionTitle}>Master Artisans</Text>
            <Text style={styles.sectionSubtitle}>
              Pick your preferred specialist
            </Text>
          </View>
          <TouchableOpacity
            style={styles.viewAllRow}
            onPress={() => setActiveTab('book-appointment')}
          >
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialIcons
              name="chevron-right"
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        {catalogLoading && barbers.length === 0 ? (
          <View style={{ paddingVertical: 20, alignItems: 'center' }}>
            <ActivityIndicator color={COLORS.primary} />
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.barbersHorizontalList}
          >
            {barbers.map((barber) => (
              <TouchableOpacity
                key={barber.id}
                style={styles.barberCard}
                activeOpacity={0.9}
                onPress={() =>
                  navigateTo('barber-detail', { barberId: barber.id })
                }
              >
                <View style={styles.barberAvatarWrapper}>
                  <Image
                    source={{ uri: barber.avatar }}
                    style={styles.barberAvatar}
                  />
                  <View style={styles.ratingBadge}>
                    <MaterialIcons
                      name="star"
                      size={11}
                      color={COLORS.primary}
                    />
                    <Text style={styles.ratingBadgeText}>{barber.rating}</Text>
                  </View>
                </View>

                <Text style={styles.barberName}>{barber.name}</Text>
                <Text style={styles.barberRole}>{barber.role.toUpperCase()}</Text>
                <Text style={styles.barberSpecialty} numberOfLines={1}>
                  {barber.specialty}
                </Text>

                <TouchableOpacity
                  style={styles.bookBarberBtn}
                  activeOpacity={0.8}
                  onPress={() => quickBookBarber(barber.id)}
                >
                  <Text style={styles.bookBarberBtnText}>
                    Book {barber.name.split(' ')[0]}
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Popular Services Grid */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionTitle}>Signature Services</Text>
            <Text style={styles.sectionSubtitle}>
              Crafted with precision &amp; care
            </Text>
          </View>
          <TouchableOpacity
            style={styles.viewAllRow}
            onPress={() => setActiveTab('services')}
          >
            <Text style={styles.viewAllText}>Full Menu</Text>
            <MaterialIcons
              name="chevron-right"
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.servicesStack}>
          {homeServicesList.map((svc) => (
            <TouchableOpacity
              key={svc.id}
              style={styles.signatureServiceRow}
              activeOpacity={0.9}
              onPress={() =>
                navigateTo('service-detail', { serviceId: svc.id })
              }
            >
              <View style={styles.signatureServiceLeft}>
                <View style={styles.signatureTitleRow}>
                  <Text style={styles.signatureServiceName}>{svc.name}</Text>
                  {svc.vip && (
                    <View style={styles.vipPill}>
                      <Text style={styles.vipPillText}>VIP</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.signatureServiceDesc}>
                  {svc.description}
                </Text>
                <View style={styles.signatureMetaRow}>
                  <Text style={styles.signaturePrice}>${svc.price}</Text>
                  <View style={styles.signatureDurationRow}>
                    <MaterialIcons
                      name="timer"
                      size={13}
                      color={COLORS.onSurfaceVariant}
                    />
                    <Text style={styles.signatureDurationText}>
                      {svc.duration} min
                    </Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.signatureBookBtn,
                  svc.vip && styles.signatureBookBtnVip,
                ]}
                activeOpacity={0.85}
                onPress={() => quickBookService(svc.id)}
              >
                <Text
                  style={[
                    styles.signatureBookBtnText,
                    svc.vip && styles.signatureBookBtnTextVip,
                  ]}
                >
                  Book
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Studio Showcase Gallery */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionTitle}>Recent Studio Cuts</Text>
            <Text style={styles.sectionSubtitle}>
              Real work straight from our chairs
            </Text>
          </View>
          <TouchableOpacity
            style={styles.viewAllRow}
            onPress={() => navigateTo('lookbook')}
          >
            <Text style={styles.viewAllText}>Lookbook</Text>
            <MaterialIcons
              name="chevron-right"
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.galleryGrid}>
          {homeGalleryList.map((cut) => (
            <TouchableOpacity
              key={cut.id}
              style={styles.galleryTile}
              activeOpacity={0.85}
              onPress={() => setSelectedGalleryCut(cut)}
            >
              <ImageBackground
                source={{ uri: cut.image }}
                style={styles.galleryImage}
                imageStyle={{ borderRadius: 12 }}
              >
                <View style={styles.galleryOverlay}>
                  <Text style={styles.galleryCutTitle}>{cut.title}</Text>
                  <Text style={styles.galleryCutSub}>{cut.subtitle}</Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Studio Information, Location & Hours Card */}
      <View style={styles.flagshipCard}>
        <TouchableOpacity
          style={styles.flagshipHeader}
          activeOpacity={0.85}
          onPress={() => navigateTo('studio-location')}
        >
          <View style={{ flex: 1 }}>
            <View style={styles.flagshipTitleRow}>
              <Text style={styles.flagshipTitle}>
                {studioInfo?.name || 'BlackLine Flagship'}
              </Text>
              <View style={styles.openNowPill}>
                <View style={styles.openNowDot} />
                <Text style={styles.openNowText}>Open Now</Text>
              </View>
            </View>
            <View style={styles.addressRow}>
              <MaterialIcons
                name="location-on"
                size={17}
                color={COLORS.primary}
              />
              <Text style={styles.addressText}>{studioAddress}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.flagshipDirectionsBtn}
            onPress={() => navigateTo('studio-location')}
            activeOpacity={0.8}
          >
            <MaterialIcons name="directions" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Map Preview Element */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={openGoogleMaps}
          style={styles.mapContainer}
        >
          <ImageBackground
            source={{ uri: MOBILE_ASSETS.mapPreview }}
            style={styles.mapImage}
            imageStyle={{ borderRadius: 10 }}
          >
            <View style={styles.mapBackdrop}>
              <View style={styles.distanceBadge}>
                <MaterialIcons
                  name="near-me"
                  size={16}
                  color={COLORS.primary}
                />
                <Text style={styles.distanceBadgeText}>
                  4.2 miles away • 12 mins
                </Text>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Schedule & Phone Contact */}
        <View style={styles.flagshipFooter}>
          <View style={styles.hoursLine}>
            <View style={styles.hoursLeft}>
              <MaterialIcons
                name="schedule"
                size={16}
                color={COLORS.primary}
              />
              <Text style={styles.hoursText}>
                Mon – Sat: 9:00 AM – 7:00 PM
              </Text>
            </View>
            <Text style={styles.sunHoursText}>Sun: 10AM – 4PM</Text>
          </View>

          <View style={styles.phoneLine}>
            <TouchableOpacity style={styles.phoneBtn} onPress={callStudio}>
              <MaterialIcons name="call" size={18} color={COLORS.primary} />
              <Text style={styles.phoneBtnText}>{studioPhone}</Text>
            </TouchableOpacity>
            <View style={styles.loungeTag}>
              <Text style={styles.loungeTagText}>
                Complimentary Espresso &amp; Whiskey bar
              </Text>
              <MaterialIcons
                name="local-cafe"
                size={15}
                color={COLORS.primary}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Gallery Lightbox Modal */}
      <Modal
        visible={!!selectedGalleryCut}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedGalleryCut(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {selectedGalleryCut && (
              <>
                <Image
                  source={{ uri: selectedGalleryCut.image }}
                  style={styles.modalImage}
                />
                <View style={styles.modalContent}>
                  <Text style={styles.modalLabel}>
                    BLACKLINE PORTFOLIO • 1214 BABCOCK
                  </Text>
                  <Text style={styles.modalTitle}>
                    {selectedGalleryCut.title}
                  </Text>
                  <Text style={styles.modalSub}>
                    {selectedGalleryCut.subtitle}
                  </Text>

                  <View style={styles.modalBtns}>
                    <TouchableOpacity
                      style={styles.modalBookBtn}
                      onPress={() => {
                        setSelectedGalleryCut(null);
                        setActiveTab('book-appointment');
                      }}
                    >
                      <Text style={styles.modalBookBtnText}>
                        Book This Look
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.modalCloseBtn}
                      onPress={() => setSelectedGalleryCut(null)}
                    >
                      <Text style={styles.modalCloseBtnText}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 110,
    gap: 24,
  },
  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcomeLeft: {
    flex: 1,
  },
  memberBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  memberTierText: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  welcomeHeadline: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.onSurface,
    letterSpacing: -0.5,
  },
  verifiedCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loyaltyStrip: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(197, 155, 99, 0.3)',
    marginTop: -10,
  },
  loyaltyStripLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  loyaltyStripText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  instantCard: {
    backgroundColor: COLORS.surfaceContainerHigh,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#353534',
  },
  instantTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quickReschedulePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surfaceContainerHighest,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  quickRescheduleText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.onSurfaceVariant,
  },
  earliestLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  instantMid: {
    gap: 4,
  },
  instantTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  instantTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  instantTimeSub: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
  },
  instantBarberHighlight: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  instantActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  claimSlotBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  claimSlotBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  otherTimesBtn: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otherTimesBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  sectionBlock: {
    gap: 10,
  },
  sectionHeaderMini: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  sectionLabelCaps: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: COLORS.onSurfaceVariant,
  },
  inHoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  smallDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  inHoursText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  nextVisitCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  nextVisitTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  nextVisitInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  scissorsBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextVisitTitles: {
    flex: 1,
  },
  nextVisitService: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  nextVisitBarberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  nextVisitBarberText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  confirmedBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(236, 191, 132, 0.15)',
  },
  confirmedBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  nextVisitBottomBar: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nextVisitDateLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextVisitDateTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  nextVisitDateSub: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  nextVisitActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  passBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  passBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  directionsIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  barbersHorizontalList: {
    gap: 10,
    paddingVertical: 4,
  },
  barberCard: {
    width: 168,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  barberAvatarWrapper: {
    position: 'relative',
    marginBottom: 8,
  },
  barberAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: COLORS.surfaceContainerLowest,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  barberName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  barberRole: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
    letterSpacing: 0.6,
    marginTop: 2,
  },
  barberSpecialty: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
    marginBottom: 10,
  },
  bookBarberBtn: {
    width: '100%',
    height: 36,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookBarberBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  servicesStack: {
    gap: 8,
  },
  signatureServiceRow: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  signatureServiceLeft: {
    flex: 1,
    paddingRight: 10,
  },
  signatureTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  signatureServiceName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  vipPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(236, 191, 132, 0.2)',
  },
  vipPillText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  signatureServiceDesc: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 3,
  },
  signatureMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  signaturePrice: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  signatureDurationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  signatureDurationText: {
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  signatureBookBtn: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signatureBookBtnVip: {
    backgroundColor: COLORS.primaryContainer,
  },
  signatureBookBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  signatureBookBtnTextVip: {
    color: COLORS.onPrimaryFixed,
    fontWeight: '700',
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  galleryTile: {
    width: '48.5%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceContainerHigh,
  },
  galleryImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  galleryOverlay: {
    padding: 10,
    backgroundColor: 'rgba(14, 14, 14, 0.72)',
  },
  galleryCutTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  galleryCutSub: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 1,
  },
  flagshipCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  flagshipHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  flagshipTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  flagshipTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  openNowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: COLORS.emeraldBg,
  },
  openNowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.emeraldText,
  },
  openNowText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.emeraldText,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addressText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  flagshipDirectionsBtn: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapContainer: {
    height: 128,
    borderRadius: 10,
    overflow: 'hidden',
  },
  mapImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapBackdrop: {
    backgroundColor: 'rgba(19, 19, 19, 0.35)',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: 'rgba(14, 14, 14, 0.9)',
  },
  distanceBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  flagshipFooter: {
    gap: 10,
  },
  hoursLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hoursLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hoursText: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  sunHoursText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  phoneLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  phoneBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  phoneBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  loungeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  loungeTagText: {
    fontSize: 10,
    color: COLORS.onSurfaceVariant,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.82)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: 16,
    overflow: 'hidden',
  },
  modalImage: {
    width: '100%',
    height: 320,
  },
  modalContent: {
    padding: 16,
    gap: 6,
  },
  modalLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  modalSub: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
  },
  modalBtns: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  modalBookBtn: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBookBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.onPrimaryFixed,
  },
  modalCloseBtn: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
});
