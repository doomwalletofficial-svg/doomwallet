import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc, onSnapshot, updateDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { isFirebaseReady } from '../lib/firebase';
import { UserData } from '../types';

interface AuthContextType {
  user: User | null;
  userData: UserData | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Helper to ensure Firebase is configured
  const ensureFirebase = () => {
    if (!isFirebaseReady) {
      throw new Error('Backend not configured: Missing Firebase environment variables. Add them in a .env file (see .env.example).');
    }
  };

  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const checkSubscriptionExpiry = async (userDoc: UserData, userRef: any) => {
    // Skip expiry check for lifetime subscriptions
    if (userDoc.subscriptionType === 'lifetime') {
      // Ensure lifetime subscriptions have null end date
      if (userDoc.subscriptionEndDate !== null) {
        await updateDoc(userRef, {
          subscriptionEndDate: null
        });
        return {
          ...userDoc,
          subscriptionEndDate: null
        };
      }
      return userDoc;
    }

    if (userDoc.subscriptionEndDate && userDoc.isSubscribed) {
      const endDate = new Date(userDoc.subscriptionEndDate);
      const now = new Date();
      
      if (now > endDate) {
        await updateDoc(userRef, {
          isSubscribed: false,
          subscriptionType: null,
          subscriptionEndDate: null,
          subscriptionStartDate: null,
          autoRenew: false
        });
        
        return {
          ...userDoc,
          isSubscribed: false,
          subscriptionType: null,
          subscriptionEndDate: null,
          subscriptionStartDate: null,
          autoRenew: false
        };
      }
    }
    return userDoc;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const unsubscribeDoc = onSnapshot(userDocRef, async (docSnapshot) => {
          if (docSnapshot.exists()) {
            const userData = docSnapshot.data() as UserData;
            const updatedData = await checkSubscriptionExpiry(userData, userDocRef);
            setUserData(updatedData);
          }
        });

        return () => unsubscribeDoc();
      } else {
        setUserData(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  \1
    ensureFirebase();
    if (!user) return;
    
    const userRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userRef);
    if (userDoc.exists()) {
      const userData = userDoc.data() as UserData;
      const updatedData = await checkSubscriptionExpiry(userData, userRef);
      setUserData(updatedData);
    }
  };

  \1
    ensureFirebase();
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });
    
    const userData: UserData = {
      name,
      email,
      createdAt: new Date().toISOString(),
      balance: 0,
      isAdmin: false,
      virtualCards: [],
      transactions: [],
      vccCredits: 0
    };
    
    await setDoc(doc(db, 'users', user.uid), userData);
    setUserData(userData);
  };

  \1
    ensureFirebase();
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    const userRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userRef);
    if (userDoc.exists()) {
      const userData = userDoc.data() as UserData;
      const updatedData = await checkSubscriptionExpiry(userData, userRef);
      setUserData(updatedData);
    }
  };

  \1
    ensureFirebase();
    const provider = new GoogleAuthProvider();
    const { user } = await signInWithPopup(auth, provider);
    
    const userRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      const userData: UserData = {
        name: user.displayName || '',
        email: user.email || '',
        createdAt: new Date().toISOString(),
        balance: 0,
        isAdmin: false,
        virtualCards: [],
        transactions: []
      };
      await setDoc(userRef, userData);
      setUserData(userData);
    } else {
      const userData = userDoc.data() as UserData;
      const updatedData = await checkSubscriptionExpiry(userData, userRef);
      setUserData(updatedData);
    }
  };

  \1
    ensureFirebase();
    await firebaseSignOut(auth);
    setUserData(null);
  };

  \1
    ensureFirebase();
    await sendPasswordResetEmail(auth, email);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      userData, 
      loading, 
      signUp, 
      signIn,
      signInWithGoogle,
      signOut, 
      resetPassword,
      refreshUserData
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};