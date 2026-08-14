import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBxSzUXYYSLopTgYfKa9S6TdFjqBxUJ3lU",
  authDomain: "eovisas-ebfe8.firebaseapp.com",
  projectId: "eovisas-ebfe8",
  appId: "1:617646215212:web:3e85fc9b5e54c397ff8189",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };