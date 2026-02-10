import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBn0nbZ1XQsxkiD9Cefj_FTGNpK3VhTpMY',
  authDomain: 'kyozoverse.firebaseapp.com',
  projectId: 'kyozoverse',
  storageBucket: 'kyozoverse.appspot.com',
  messagingSenderId: '1061297794599',
  appId: '1:1061297794599:web:23a0dd107dc36cff44a802',
  measurementId: 'G-33S7RT90CJ',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
