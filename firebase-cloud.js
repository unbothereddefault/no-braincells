// NO BRAINCELLS Firebase cloud layer — Firebase JS SDK 13.5.1
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, query, orderBy, limit, getDocs, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCF_7IrEJPU6V4S9RqN1Td_AameIFcZL5U',
  authDomain: 'no-braincells.firebaseapp.com',
  projectId: 'no-braincells',
  storageBucket: 'no-braincells.firebasestorage.app',
  messagingSenderId: '1091744211506',
  appId: '1:1091744211506:web:039caa8b25a44ed71d122b'
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });
let currentUser = null;
let lastWrite = 0;
const dayKey = () => new Date().toISOString().slice(0,10);
const localState = () => { try { return JSON.parse(localStorage.getItem('nobraincells_v3')) || {}; } catch { return {}; } };
const cleanProfile = (s, user) => ({
  uid: user.uid,
  username: String(s.guestName || user.displayName || 'PLAYER').slice(0,18),
  points: Math.max(0, Number(s.points)||0),
  streak: Math.max(0, Number(s.streak)||0),
  progress: s.progress || {},
  updatedAt: serverTimestamp()
});
function mergeCloud(local, cloud) {
  const merged = {...local};
  merged.guestName = cloud.username || local.guestName;
  merged.points = Math.max(Number(local.points)||0, Number(cloud.points)||0);
  merged.streak = Math.max(Number(local.streak)||0, Number(cloud.streak)||0);
  merged.progress = {...(local.progress||{})};
  for (const [cat, cp] of Object.entries(cloud.progress||{})) {
    const lp = merged.progress[cat] || {};
    const union = (a,b) => [...new Set([...(Array.isArray(a)?a:[]), ...(Array.isArray(b)?b:[])])];
    merged.progress[cat] = {...cp, ...lp,
      completedIds: union(cp.completedIds, lp.completedIds),
      attemptedIds: union(cp.attemptedIds, lp.attemptedIds),
      points: Math.max(Number(cp.points)||0, Number(lp.points)||0),
      rounds: Math.max(Number(cp.rounds)||0, Number(lp.rounds)||0),
      done: Math.max(Number(cp.done)||0, Number(lp.done)||0),
      best: Math.max(Number(cp.best)||0, Number(lp.best)||0),
      groupBonusAwarded: !!(cp.groupBonusAwarded || lp.groupBonusAwarded)
    };
  }
  return merged;
}
async function syncProfile() {
  if (!currentUser) return;
  const ref = doc(db,'users',currentUser.uid);
  const snap = await getDoc(ref);
  let state = localState();
  if (snap.exists()) {
    state = mergeCloud(state, snap.data());
    localStorage.setItem('nobraincells_v3', JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('nbc-cloud-merged'));
  }
  await publish(state);
}
async function publish(state=localState()) {
  if (!currentUser) return;
  // Debounce repeated local saves; Firestore is updated after scoring/profile edits.
  const now = Date.now(); if (now-lastWrite < 1200) return; lastWrite=now;
  const payload = cleanProfile(state,currentUser);
  await setDoc(doc(db,'users',currentUser.uid),payload,{merge:true});
  // Public leaderboard entry intentionally contains no email address.
  await setDoc(doc(db,'leaderboard',currentUser.uid), {
    uid:currentUser.uid, username:payload.username, points:payload.points,
    streak:payload.streak, updatedAt:serverTimestamp()
  },{merge:true});
  await setDoc(doc(db,'dailyLeaderboard',dayKey(),'players',currentUser.uid), {
    uid:currentUser.uid, username:payload.username, points:payload.points,
    updatedAt:serverTimestamp()
  },{merge:true});
}
async function fetchBoard(kind='global') {
  const ref = kind==='daily' ? collection(db,'dailyLeaderboard',dayKey(),'players') : collection(db,'leaderboard');
  const q = query(ref,orderBy('points','desc'),limit(50));
  const snap = await getDocs(q);
  return snap.docs.map((d,i)=>({rank:i+1,...d.data()}));
}
window.NBC_CLOUD = {
  signIn: async () => {
    try { await signInWithPopup(auth,provider); }
    catch (e) {
      if (['auth/popup-blocked','auth/popup-closed-by-user','auth/cancelled-popup-request'].includes(e.code)) await signInWithRedirect(auth,provider);
      else throw e;
    }
  },
  signOut: () => signOut(auth),
  getUser: () => currentUser,
  publish,
  fetchBoard,
  ready: new Promise(resolve => {
    getRedirectResult(auth).catch(err=>console.warn('Google redirect result:',err.code||err));
    onAuthStateChanged(auth, async user => {
      currentUser=user;
      try { if(user) await syncProfile(); } catch(err) { console.error(err); window.dispatchEvent(new CustomEvent('nbc-cloud-error',{detail:err})); }
      window.dispatchEvent(new CustomEvent('nbc-auth-changed',{detail:{user}}));
      resolve(user);
    });
  })
};
window.addEventListener('nbc-state-saved', e => { if(currentUser) publish(e.detail).catch(err=>console.error('Cloud save failed',err)); });
