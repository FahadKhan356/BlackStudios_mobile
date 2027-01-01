# BlackLine Studios Mobile — Cloud Firestore Database Architecture

- **Firebase Project ID:** `blackline-studios-mob-sa-6c16e`
- **Database Instance:** `(default)` — Cloud Firestore **Standard Edition** (`nam5` North America multi-region)
- **Plan Compatibility:** 100% **Spark Free Tier** compatible (no Blaze card required; zero Cloud Functions dependency for double-booking protection)
- **Auth Providers:** Email/Password + Anonymous VIP Preview (Phone SMS optional later on Blaze)

---

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    STUDIOS ||--o{ SERVICES : offers
    STUDIOS ||--o{ BARBERS : employs
    STUDIOS ||--o{ LOOKBOOK : showcases
    STUDIOS ||--o{ LOYALTY_REWARDS : provides
    BARBERS ||--o{ REVIEWS : receives
    USERS ||--o{ APPOINTMENTS : books
    BARBERS ||--o{ APPOINTMENTS : fulfills
    APPOINTMENTS ||--|| SLOT_LOCKS : reserves
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ LOYALTY_LEDGER : tracks
    USERS ||--o{ REDEEMED_REWARDS : unlocks
```

---

## 2. Top-Level Collections & Subcollections

### 2.1 `studios/{studioId}` (Flagship doc ID: `flagship-babcock`)
Public read, Admin write. Powers **Home**, **Book Appointment**, and **Studio Location & Concierge** screens.
| Field | Type | Description |
|---|---|---|
| `name` | `string` | `"BlackLine Studios Flagship"` |
| `address` | `string` | `"1214 Babcock Rd, Studio 4B"` |
| `city`, `state`, `zip` | `string` | `"San Antonio"`, `"TX"`, `"78201"` |
| `phone`, `smsDesk` | `string` | Studio contact lines |
| `timezone` | `string` | `"America/Chicago"` |
| `coordinates` | `map` | `{ lat: number, lng: number }` |
| `weeklyHours` | `array<map>` | `[{ day, open, close, label, isClosed }]` |
| `loungeMenu` | `array<map>` | Complimentary espresso/cold brew/single-malt drinks |
| `cancellationWindowHours` | `number` | `2` (free cancellation guarantee) |
| `loyaltyPointsPerDollar` | `number` | `1` |
| `updatedAt` | `timestamp` | Last update time |

---

### 2.2 `services/{serviceId}` (e.g. `h1`..`h5`, `b1`..`b6`, `c1`..`c2`)
Public read, Admin write. Powers **Home Signature Services**, **Services Menu**, **Service Ritual Detail**, and **Booking Wizard**.
| Field | Type | Description |
|---|---|---|
| `studioId` | `string` | `"flagship-babcock"` |
| `category` | `string` | `'haircuts' \| 'beard' \| 'combos'` |
| `name` | `string` | Treatment title |
| `description` | `string` | Full description |
| `priceCents` | `number` | Integer cents (e.g. `4500` for `$45.00`) |
| `durationMinutes` | `number` | Duration in minutes (e.g. `45`) |
| `tag` | `string \| null` | Pill label (`"Hot Towel Finish"`, `"Razor Edge"`) |
| `badge` | `string \| null` | Highlight badge (`"Signature"`, `"Save $10"`) |
| `isSignature` | `boolean` | Featured on Home screen |
| `isVip` | `boolean` | Highlights VIP styling on Home |
| `isActive` | `boolean` | Soft-disable without breaking past appointments |
| `sortOrder` | `number` | Display order |
| `steps` | `array<string>` | Ordered BlackLine ritual sequence steps |
| `recommendedAddOnIds` | `array<string>` | Related service IDs |
| `recommendedBarberIds` | `array<string>` | Specialist barber IDs |

---

### 2.3 `barbers/{barberId}` (e.g. `mateo`, `julian`, `dominic`)
Public read, Admin write. Powers **Home Master Artisans**, **Barber Detail**, and **Booking Switcher**.
| Field | Type | Description |
|---|---|---|
| `studioId` | `string` | `"flagship-babcock"` |
| `staffUid` | `string \| null` | Optional Firebase Auth UID for staff/barber dashboard |
| `name`, `firstName` | `string` | Full & first name |
| `role`, `craftTitle` | `string` | `"Master Barber"`, `"Master Craftsman"` |
| `specialty` | `string` | Short headline specialty |
| `specialties` | `array<string>` | Core skill pills |
| `bio` | `string` | Craft philosophy bio |
| `experienceYears` | `number` | Years of craft experience |
| `cutsCompletedCount` | `number` | Lifetime chair visits |
| `ratingAvg` | `number` | Aggregate average rating (1.0–5.0) |
| `reviewCount` | `number` | Total verified review count |
| `chairLabel` | `string` | `"Chair 01 • Main Atelier"` |
| `instagram` | `string` | Social handle |
| `avatarUrl`, `bookingAvatarUrl`, `apptAvatarUrl` | `string` | Portrait URLs |
| `workingHours` | `map` | Per-day slot availability template |
| `isActive` | `boolean` | Active in booking roster |
| `sortOrder` | `number` | Display order |

#### Subcollection: `barbers/{barberId}/reviews/{reviewId}`
Public read, Authenticated patron create (1 verified review tied to user's own `appointmentId`), Admin moderate/delete.
- `userId`, `appointmentId`, `authorDisplayName`, `rating` (1–5), `comment` (max 600 chars), `verifiedVisit`, `createdAt`.

---

### 2.4 `lookbook/{lookId}`
Public read, Admin/Barber write. Powers **Home Recent Cuts** and **Studio Lookbook Gallery**.
- `studioId`, `title`, `subtitle`, `category` (`'fades' | 'crops' | 'beard' | 'classic'`), `barberId`, `serviceId`, `formula`, `durationLabel`, `imageUrl`, `isFeatured`, `sortOrder`, `createdAt`.

---

### 2.5 `loyaltyRewards/{rewardId}`
Public read, Admin write. Powers **VIP Loyalty & Rewards** screen.
- `studioId`, `title`, `subtitle`, `pointsCost`, `icon`, `tag`, `isActive`, `sortOrder`.

---

### 2.6 `users/{uid}`
Owner read & constrained profile update (cannot self-modify `role`, `loyaltyPoints`, `tier`, `visitsCount`, or `attendanceScore`). Admin read/write.
- `uid`, `role` (`'patron' | 'barber' | 'admin'`), `name`, `firstName`, `phone`, `email`, `avatarUrl`, `memberCode`, `referralCode`, `memberSince`, `tier`, `loyaltyPoints`, `visitsCount`, `attendanceScore`, `preferredBarberId`, `preferences` (`{ smsAlerts, calendarSync, beveragePref }`), `barberFormula` (`{ fadeType, guardSize, topStyle, neckline, beardStyle, towelFinish, notes, updatedAt }`), `savedLookIds` (`array<string>`, max 50), `createdAt`, `updatedAt`.

#### Subcollections under `users/{uid}`:
1. **`notifications/{notificationId}`** — Owner read & mark-as-read (`read: true` only); Admin create/delete.
   - `category` (`'bookings' | 'vip' | 'system'`), `icon`, `title`, `body`, `read`, `actionLabel`, `actionType`, `actionTargetId`, `createdAt`.
2. **`loyaltyLedger/{entryId}`** — Owner read only; Admin/Server immutable append-only log.
   - `type` (`'earn' | 'redeem' | 'referral_bonus' | 'adjustment'`), `pointsDelta`, `balanceAfter`, `rewardId`, `appointmentId`, `description`, `createdAt`.
3. **`redeemedRewards/{redemptionId}`** — Owner read; Admin/Server create & status transition (`'active' | 'used' | 'expired'`).
   - `rewardId`, `title`, `pointsSpent`, `status`, `redeemedAt`, `usedAt`.

---

### 2.7 `appointments/{appointmentId}`
Private per patron (`userId == request.auth.uid`), readable/updatable by assigned barber or studio admin.
| Field | Type | Description |
|---|---|---|
| `refCode` | `string` | Human booking code (`#BLS-8492`) |
| `studioId` | `string` | `"flagship-babcock"` |
| `userId` | `string` | Patron Firebase Auth UID |
| `patronName`, `patronPhone` | `string` | Denormalized patron contact snapshot |
| `barberId`, `barberName`, `barberRole`, `barberAvatarUrl` | `string` | Barber snapshot |
| `serviceIds` | `array<string>` | Selected service IDs (1–6 items) |
| `servicesSnapshot` | `array<map>` | Frozen `{ id, name, priceCents, durationMinutes }` at booking time |
| `serviceTitle` | `string` | Display summary (`"Fade Cut + Beard Trim"`) |
| `totalPriceCents` | `number` | Frozen total in cents |
| `totalDurationMinutes` | `number` | Frozen total duration |
| `dateKey` | `string` | `"YYYY-MM-DD"` (e.g. `"2024-10-15"`) |
| `timeSlot` | `string` | `"14:00"` (24h key) or `"02:00 PM"` |
| `slotLockId` | `string` | Deterministic lock doc ID (`mateo_2024-10-15_1400`) |
| `scheduledAt` | `timestamp` | Exact UTC start time |
| `status` | `string` | `'confirmed' \| 'completed' \| 'cancelled' \| 'no_show'` |
| `paymentStatus` | `string` | `'pay_in_studio' \| 'paid' \| 'refunded'` |
| `barberNotes` | `string` | Optional patron notes (max 500 chars) |
| `calendarSynced` | `boolean` | Device calendar sync flag |
| `cancellationFeeWaived` | `boolean` | Free 2-hour policy flag |
| `cancelledAt` | `timestamp \| null` | Cancellation timestamp |
| `createdAt`, `updatedAt` | `timestamp` | Audit timestamps |

---

### 2.8 `slotLocks/{slotLockId}` — Zero-Cost Anti-Double-Booking Concurrency Lock
Deterministic ID format: **`{barberId}_{YYYY-MM-DD}_{HHmm}`** (e.g. `mateo_2024-10-15_1400`).
- **Why this exists:** On Spark Free Tier (without backend servers), two patrons tapping `02:00 PM` with `Mateo Cruz` at the same millisecond cannot double-book because both run a Firestore transaction attempting to `create` the exact same `slotLocks/mateo_2024-10-15_1400` document. Firestore enforces uniqueness atomically — only the first transaction commits!
- **Privacy by design:** Contains **zero patron PII** (`barberId`, `dateKey`, `timeSlot`, `appointmentId`, `userId`, `status`, `createdAt`) so any signed-in patron can query available/booked slots for a barber+date without reading other patrons' `appointments`.
- **Lifecycle:** Created on booking; deleted (or released & re-created atomically) on cancel/reschedule.

---

## 3. Core Query Patterns (Backed by `firestore.indexes.json`)
1. **Patron Appointments by Tab:** `appointments` where `userId == uid` AND `status == 'confirmed'` orderBy `scheduledAt ASC` (and `DESC` for past/cancelled).
2. **Barber Day Schedule (Staff/Admin):** `appointments` where `barberId == id` AND `dateKey == 'YYYY-MM-DD'` orderBy `scheduledAt ASC`.
3. **Live Slot Availability:** `slotLocks` where `barberId == id` AND `dateKey == 'YYYY-MM-DD'` AND `status == 'booked'`.
4. **Services Menu by Category:** `services` where `isActive == true` AND `category == cat` orderBy `sortOrder ASC`.
5. **Lookbook Gallery by Category:** `lookbook` where `category == cat` orderBy `sortOrder ASC`.
6. **Patron Unread Notifications:** `users/{uid}/notifications` where `read == false` orderBy `createdAt DESC`.
7. **Barber Verified Reviews:** `barbers/{barberId}/reviews` orderBy `createdAt DESC`.

---

## 4. Seeded Catalog Status (Verified via Firebase MCP)
Seeded directly into `projects/blackline-studios-mob-sa-6c16e/databases/(default)` using Firebase MCP (`firestore_update_document`) and verified with `firestore_list_documents`:

| Collection | Count | Document IDs |
|---|---|---|
| `studios` | 1 | `flagship-babcock` |
| `barbers` | 3 | `mateo`, `julian`, `dominic` |
| `services` | 13 | `h1`–`h5`, `b1`–`b6`, `c1`–`c2` |
| `lookbook` | 6 | `cut-1`–`cut-6` |
| `loyaltyRewards` | 4 | `rew-1`–`rew-4` |
| **Total** | **27** | All rule-compliant & ready for live reads |
