import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
});

export function handleFirestoreError(error, operationType, path) {
  const user = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid || null,
      email: user?.email || null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId || null,
      providerInfo:
        user?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const appleProvider = new OAuthProvider('apple.com');
appleProvider.addScope('email');
appleProvider.addScope('name');

const githubProvider = new GithubAuthProvider();
githubProvider.addScope('user:email');

export async function signInWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signInWithApple() {
  const credential = await signInWithPopup(auth, appleProvider);
  return credential.user;
}

export async function signInWithGithub() {
  const credential = await signInWithPopup(auth, githubProvider);
  return credential.user;
}

export async function signOutUser() {
  await signOut(auth);
}

export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

function sanitizeString(value, maxLen, fallback = '') {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) return fallback;
  return text.slice(0, maxLen);
}

export async function ensureUserProfile(user) {
  if (!user || !user.uid) return;
  const profilePath = `users/${user.uid}`;
  const profileRef = doc(db, 'users', user.uid);

  const payload = {
    uid: sanitizeString(user.uid, 128),
    displayName: sanitizeString(user.displayName, 120, 'SkillSkool Learner'),
    email: sanitizeString(user.email, 200, 'learner@skillskool.example'),
    updatedAt: serverTimestamp(),
  };

  if (typeof user.photoURL === 'string' && user.photoURL.trim()) {
    payload.photoURL = sanitizeString(user.photoURL, 500);
  }

  let existingSnap = null;
  try {
    existingSnap = await getDoc(profileRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, profilePath);
  }

  if (!existingSnap || !existingSnap.exists()) {
    try {
      await setDoc(profileRef, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, profilePath);
    }
  } else {
    try {
      await updateDoc(profileRef, payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, profilePath);
    }
  }
}

export function subscribeToEnrollments(userId, onUpdate, onError) {
  const path = `users/${userId}/enrollments`;
  const q = query(
    collection(db, 'users', userId, 'enrollments'),
    where('userId', '==', userId)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const records = new Map();
      snapshot.forEach((docSnap) => {
        records.set(docSnap.id, docSnap.data());
      });
      onUpdate(records);
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function enrollInCourse(user, course) {
  if (!user || !user.uid || !course) return;
  await ensureUserProfile(user);

  const enrollmentPath = `users/${user.uid}/enrollments/${course.id}`;
  const enrollmentRef = doc(db, 'users', user.uid, 'enrollments', course.id);

  const payload = {
    courseId: sanitizeString(course.id, 128),
    userId: sanitizeString(user.uid, 128),
    title: sanitizeString(course.title, 200),
    category: sanitizeString(course.category, 60),
    price: Number(course.price) || 0,
    status: 'enrolled',
    enrolledAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(enrollmentRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, enrollmentPath);
  }
}

export async function markCourseCompleted(userId, courseId) {
  if (!userId || !courseId) return;
  const enrollmentPath = `users/${userId}/enrollments/${courseId}`;
  const enrollmentRef = doc(db, 'users', userId, 'enrollments', courseId);

  try {
    await updateDoc(enrollmentRef, {
      status: 'completed',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, enrollmentPath);
  }
}

export async function unenrollFromCourse(userId, courseId) {
  if (!userId || !courseId) return;
  const enrollmentPath = `users/${userId}/enrollments/${courseId}`;
  const enrollmentRef = doc(db, 'users', userId, 'enrollments', courseId);

  try {
    await deleteDoc(enrollmentRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, enrollmentPath);
  }
}
