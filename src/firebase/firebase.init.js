import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCAm5O3RLlhGAAGZHpEeQQ7dxYTxTrlJbg",
  authDomain: "topic-tower.firebaseapp.com",
  projectId: "topic-tower",
  storageBucket: "topic-tower.firebasestorage.app",
  messagingSenderId: "221354184186",
  appId: "1:221354184186:web:cd7420d3994bfe53432843",
};

export const app = initializeApp(firebaseConfig);
