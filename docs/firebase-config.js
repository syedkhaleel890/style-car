import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Replace this block with the firebaseConfig block from your Style Car web app.
const firebaseConfig = {
  apiKey: "AIzaSyC7szVsNB460XnaJ0lNZqzSbaOdcx8KsgA",
  authDomain: "style-car.firebaseapp.com",
  projectId: "style-car",
  appId: "1:994103668758:web:5a95efeb1224e9d734c537"
};

export const auth = getAuth(initializeApp(firebaseConfig));
