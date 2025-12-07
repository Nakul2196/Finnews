import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbNWnkNYM21kzjBf8zxvbapC-iB712ZOo",
  authDomain: "fin-news-6589d.firebaseapp.com",
  projectId: "fin-news-6589d",
  storageBucket: "fin-news-6589d.firebasestorage.app",
  messagingSenderId: "550085568878",
  appId: "1:550085568878:web:eea52a53bb8f65f4e0f97f"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

