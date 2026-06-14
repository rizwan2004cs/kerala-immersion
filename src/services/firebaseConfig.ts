// Firebase Configuration
// ============================================================
// SETUP INSTRUCTIONS FOR FIREBASE CONSOLE:
//
// 1. Go to https://console.firebase.google.com/
// 2. Click "Add project" → name it "Kerala Immersion" → Create
// 3. In the project, click the Web icon (</>)  to add a web app
// 4. Register with nickname "kerala-immersion-app"
// 5. Copy the firebaseConfig values and paste them below
// 6. Go to Authentication → Sign-in method:
//    a. Enable "Email/Password"
//    b. Enable "Google" → set a project support email → Save
// 7. For Google Sign-In on Android:
//    a. Go to Project Settings → General
//    b. Scroll to bottom and note your "Web client ID"
//       (it's auto-created under OAuth 2.0 Client IDs)
//    c. If you need the Android client ID, go to Google Cloud Console
//       https://console.cloud.google.com/apis/credentials
//       → find your project → copy the Web client ID
//    d. Paste it as GOOGLE_WEB_CLIENT_ID below
// ============================================================

import { initializeApp, getApps, getApp } from 'firebase/app';
import {
    initializeAuth,
    getAuth,
    // @ts-ignore — Expo compatible persistence
    getReactNativePersistence,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⬇️ Firebase Config (Kerala Immersion) ⬇️
const firebaseConfig = {
    apiKey: 'AIzaSyCik-Xwoc8whbb76lTDap9KtEV1600yeUI',
    authDomain: 'kerala-immersion.firebaseapp.com',
    projectId: 'kerala-immersion',
    storageBucket: 'kerala-immersion.firebasestorage.app',
    messagingSenderId: '322262553982',
    appId: '1:322262553982:web:3aa945c56b42799c018f2f',
};

export const GOOGLE_WEB_CLIENT_ID = '322262553982-800u1f4qfi7cct0psakfv5g309as78qc.apps.googleusercontent.com';
export const GOOGLE_ANDROID_CLIENT_ID = '322262553982-ti9q1moj2ujnkcgiu7cc8cd4fbdqm8io.apps.googleusercontent.com';

// Initialize Firebase (avoid re-initialization)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth with AsyncStorage persistence
let auth: ReturnType<typeof getAuth>;
try {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
} catch {
    // Auth already initialized
    auth = getAuth(app);
}

export { app, auth };
