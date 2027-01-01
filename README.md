# BlackLine Studios — Mobile App (React Native / Expo)

Complete end-to-end **Atelier Obsidian** luxury dark-theme barbershop mobile application UI for **BlackLine Studios (1214 Babcock Rd, Studio 4B, San Antonio, TX)** built in React Native + Expo.

## Design System
- **Theme:** Atelier Obsidian (`#131313` obsidian surface, `#201f1f` tonal cards, `#c59b63` / `#ecbf84` champagne brass accents)
- **Typography:** Hanken Grotesk (`@expo-google-fonts/hanken-grotesk`)
- **Primitives:** `src/components/ObsidianUI.js` (`ScreenSubHeader`, `GoldButton`, `SecondaryButton`, `SectionTitleRow`, `ObsidianDivider`)

## End-to-End UI Screens (15 Screens)
1. **Splash & Luxury Onboarding (`OnboardingScreen.js`)** — 3-slide editorial brand showcase, animated progress pills, Skip & instant VIP Preview.
2. **Sign In & 4-Digit OTP Auth (`AuthScreen.js`)** — Sign In / New Member toggle, Mobile SMS or Email, 4-digit OTP verification, instant VIP demo access.
3. **Home (`HomeScreen.js`)** — VIP tier welcome, loyalty points strip, instant slot claim, upcoming visit pass, Master Artisans carousel, signature services, recent studio cuts, flagship card.
4. **Services Menu (`ServicesScreen.js`)** — 13 artisanal grooming offerings across Haircuts, Beard & Grooming, Combos & Packages with search, category filter pills, and floating quick-booking bar.
5. **Service Ritual Detail (`ServiceDetailScreen.js`)** — 4-step BlackLine ritual sequence timeline, interactive add-on upgrades, recommended barbers, and sticky Add/Book bar.
6. **Master Artisan Profile (`BarberDetailScreen.js`)** — Specialist bio, chair assignment, rating/experience metrics, tap-to-claim next slots, barber portfolio, and verified client reviews.
7. **Book Appointment (`BookAppointmentScreen.js`)** — 5-step reservation wizard with service/barber switcher modals, horizontal date strip, segmented morning/afternoon/evening slots, VIP notes, and review modal.
8. **Booking Success (`BookingSuccessScreen.js`)** — Stitch-accurate confirmation screen with animated brass check halo, `REF #BLS-XXXX`, full reservation spec card, stateful Add to Calendar toggle, and Craft Lounge arrival card.
9. **My Appointments (`AppointmentsScreen.js`)** — Upcoming, Past, and Cancelled tabs with calendar sync, quick reschedule picker, 2-hour free cancellation modal, and settlement receipts.
10. **Studio Lookbook (`LookbookScreen.js`)** — Filterable portfolio gallery with persistent bookmarks, exact barber formula modal, and one-tap Book This Exact Look flow.
11. **Notifications Center (`NotificationsScreen.js`)** — Categorized studio alerts grouped by Today & Earlier with unread badges, Mark All Read, and deep-link actions.
12. **VIP Loyalty & Rewards (`LoyaltyScreen.js`)** — Tier I Founding VIP card, Tier II progress bar, active privileges, live reward redemption, and referral code sharing.
13. **Barber Formula & Profile Editor (`BarberFormulaScreen.js`)** — Live chair-brief preview, fade/guard/top/beard/lounge pill selectors, custom notes, and patron contact details.
14. **Flagship Studio & Concierge (`StudioLocationScreen.js`)** — Map preview, Directions/Call/SMS Concierge trio, Complimentary Craft Lounge drink menu, weekly hours table, and arrival/parking guide.
15. **VIP Profile & Express QR Pass (`ProfileScreen.js` + `App.js`)** — Full VIP hub linking every studio screen, digital Express QR Check-In Pass modal, hospitality toggles, and account controls.

## Running Locally
```bash
npm install
npx expo start
```
