// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔸 Replace these with your real Firebase config values
const firebaseConfig = {
  apiKey: "AIzaSyArkIE-Q129kpLsu1Ll1e3uLzj23DE_rJc",
  authDomain: "epicast.firebaseapp.com",
  projectId: "epicast",
  storageBucket: "epicast.firebasestorage.app",
  messagingSenderId: "423527841157",
  appId: "1:423527841157:web:3b040f8b42804525eed8ec"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export both
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;









// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyArkIE-Q129kpLsu1Ll1e3uLzj23DE_rJc",
//   authDomain: "epicast.firebaseapp.com",
//   projectId: "epicast",
//   storageBucket: "epicast.firebasestorage.app",
//   messagingSenderId: "423527841157",
//   appId: "1:423527841157:web:3b040f8b42804525eed8ec"
// };

// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);



// // // Import the functions you need from the SDKs you need
// // import { initializeApp } from "firebase/app";
// // import { getAnalytics } from "firebase/analytics";
// // // TODO: Add SDKs for Firebase products that you want to use
// // // https://firebase.google.com/docs/web/setup#available-libraries

// // // Your web app's Firebase configuration
// // // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// // const firebaseConfig = {
// //   apiKey: "AIzaSyArkIE-Q129kpLsu1Ll1e3uLzj23DE_rJc",
// //   authDomain: "epicast.firebaseapp.com",
// //   projectId: "epicast",
// //   storageBucket: "epicast.firebasestorage.app",
// //   messagingSenderId: "423527841157",
// //   appId: "1:423527841157:web:3b040f8b42804525eed8ec",
// //   measurementId: "G-4T1HSNSC1G"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);
// // const analytics = getAnalytics(app);