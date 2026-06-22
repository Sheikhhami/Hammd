import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import config from "../firebase-applet-config.json";

// Initialize Firebase
const app = initializeApp({
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  projectId: config.projectId,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  appId: config.appId,
});

// Critical: Use the specific firestoreDatabaseId for custom instances in AI Studio
export const db = getFirestore(app, (config as any).firestoreDatabaseId || "(default)");

import { getAuth } from "firebase/auth";
export const auth = getAuth(app);

