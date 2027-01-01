import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { COLLECTIONS, SUBCOLLECTIONS } from '../db/firestoreSchema';

function formatRelativeTime(ts) {
  if (!ts || typeof ts.toMillis !== 'function') return 'Just now';
  const diffMs = Date.now() - ts.toMillis();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

/**
 * Real-time subscription to verified reviews under barbers/{barberId}/reviews.
 */
export function subscribeBarberReviews(barberId, onUpdate, onError) {
  if (!barberId) return () => {};
  const q = query(
    collection(
      db,
      COLLECTIONS.BARBERS,
      barberId,
      SUBCOLLECTIONS.BARBER_REVIEWS
    ),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    q,
    (snap) => {
      const reviews = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: data.userId,
          appointmentId: data.appointmentId,
          author: data.authorDisplayName || 'VIP Patron',
          rating: Number(data.rating || 5).toFixed(1),
          date: formatRelativeTime(data.createdAt),
          comment: data.comment || '',
          verifiedVisit: Boolean(data.verifiedVisit),
        };
      });
      onUpdate(reviews);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Submits a verified patron review at barbers/{barberId}/reviews/{appointmentId}
 * strictly matching firestore.rules (deterministic ID == appointmentId, verifiedVisit == true).
 */
export async function submitVerifiedBarberReview({
  barberId,
  appointmentId,
  userId,
  authorDisplayName,
  rating,
  comment,
}) {
  const reviewRef = doc(
    db,
    COLLECTIONS.BARBERS,
    barberId,
    SUBCOLLECTIONS.BARBER_REVIEWS,
    appointmentId
  );

  await setDoc(reviewRef, {
    userId,
    appointmentId,
    authorDisplayName: String(authorDisplayName || 'VIP Patron')
      .trim()
      .slice(0, 80),
    rating: Math.max(1, Math.min(5, Number(rating) || 5)),
    comment: String(comment || '').trim().slice(0, 600),
    verifiedVisit: true,
    createdAt: serverTimestamp(),
  });
}

/**
 * Real-time subscription to users/{uid}/notifications ordered newest first.
 */
export function subscribeUserNotifications(uid, onUpdate, onError) {
  if (!uid) return () => {};
  const q = query(
    collection(db, COLLECTIONS.USERS, uid, SUBCOLLECTIONS.USER_NOTIFICATIONS),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    q,
    (snap) => {
      const now = Date.now();
      const items = snap.docs.map((d) => {
        const data = d.data();
        const createdMs = data.createdAt?.toMillis?.() || now;
        const isToday = now - createdMs < 24 * 60 * 60 * 1000;
        return {
          id: d.id,
          group: isToday ? 'today' : 'earlier',
          category: data.category || 'bookings',
          icon: data.icon || 'notifications',
          title: data.title || 'Studio Update',
          body: data.body || '',
          timeAgo: formatRelativeTime(data.createdAt),
          read: Boolean(data.read),
          actionLabel: data.actionLabel || null,
          actionType: data.actionType || null,
          actionTargetId: data.actionTargetId || null,
        };
      });
      onUpdate(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Marks a single notification read: true (strictly matching firestore.rules).
 */
export async function markUserNotificationReadDoc(uid, notificationId) {
  const notifRef = doc(
    db,
    COLLECTIONS.USERS,
    uid,
    SUBCOLLECTIONS.USER_NOTIFICATIONS,
    notificationId
  );
  await updateDoc(notifRef, { read: true });
}

/**
 * Batch-marks all unread notifications read: true in Firestore.
 */
export async function markAllUserNotificationsReadDocs(uid, unreadIds) {
  if (!uid || !unreadIds || unreadIds.length === 0) return;
  const batch = writeBatch(db);
  unreadIds.forEach((id) => {
    const ref = doc(
      db,
      COLLECTIONS.USERS,
      uid,
      SUBCOLLECTIONS.USER_NOTIFICATIONS,
      id
    );
    batch.update(ref, { read: true });
  });
  await batch.commit();
}

/**
 * Real-time subscription to users/{uid}/redeemedRewards.
 */
export function subscribeUserRedeemedRewards(uid, onUpdate, onError) {
  if (!uid) return () => {};
  const q = query(
    collection(db, COLLECTIONS.USERS, uid, SUBCOLLECTIONS.USER_REDEEMED_REWARDS),
    orderBy('redeemedAt', 'desc')
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Real-time subscription to immutable users/{uid}/loyaltyLedger audit history.
 */
export function subscribeUserLoyaltyLedger(uid, onUpdate, onError) {
  if (!uid) return () => {};
  const q = query(
    collection(db, COLLECTIONS.USERS, uid, SUBCOLLECTIONS.USER_LOYALTY_LEDGER),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}
