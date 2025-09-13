
'use client';

import { createContext, useContext, ReactNode } from 'react';
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-5798596734-aefce",
  "appId": "1:9301239149:web:a6ed3a678e19979a71e664",
  "storageBucket": "studio-5798596734-aefce.firebasestorage.app",
  "apiKey": "AIzaSyCTWCQYeL15kvLhkJEpLppEJdY9J6d3hFo",
  "authDomain": "studio-5798596734-aefce.firebaseapp.com",
  "messagingSenderId": "9301239149"
};


interface FirebaseContextType {
  app: FirebaseApp;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const FirebaseProvider = ({ children }: { children: ReactNode }) => {
  return (
    <FirebaseContext.Provider value={{ app }}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
