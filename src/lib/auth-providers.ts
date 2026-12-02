import {
  signInWithPopup,
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

// GitHub Authentication
export const loginWithGithub = async () => {
  const provider = new GithubAuthProvider();
  provider.addScope('user:email');
  
  try {
    const result = await signInWithPopup(auth, provider);
    
    // Create user document if first time login
    await setDoc(
      doc(db, 'users', result.user.uid),
      {
        displayName: result.user.displayName || 'GitHub User',
        email: result.user.email,
        photoURL: result.user.photoURL,
        provider: 'github',
        createdAt: new Date().toISOString(),
        progress: {
          'sap-ewm': { completedTopics: 0, totalTopics: 120, lastActivity: null },
          'ai-ml': { completedTopics: 0, totalTopics: 100, lastActivity: null },
          'arabic': { completedTopics: 0, totalTopics: 40, lastActivity: null },
          'german': { completedTopics: 0, totalTopics: 40, lastActivity: null }
        }
      },
      { merge: true }
    );
    
    console.log('✅ Logged in with GitHub:', result.user.email);
    return result.user;
  } catch (error: any) {
    console.error('❌ GitHub login failed:', error.message);
    throw error;
  }
};

// Google Authentication
export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  
  try {
    const result = await signInWithPopup(auth, provider);
    
    // Create user document if first time login
    await setDoc(
      doc(db, 'users', result.user.uid),
      {
        displayName: result.user.displayName || 'Google User',
        email: result.user.email,
        photoURL: result.user.photoURL,
        provider: 'google',
        createdAt: new Date().toISOString(),
        progress: {
          'sap-ewm': { completedTopics: 0, totalTopics: 120, lastActivity: null },
          'ai-ml': { completedTopics: 0, totalTopics: 100, lastActivity: null },
          'arabic': { completedTopics: 0, totalTopics: 40, lastActivity: null },
          'german': { completedTopics: 0, totalTopics: 40, lastActivity: null }
        }
      },
      { merge: true }
    );
    
    console.log('✅ Logged in with Google:', result.user.email);
    return result.user;
  } catch (error: any) {
    console.error('❌ Google login failed:', error.message);
    throw error;
  }
};

// Email/Password Registration
export const registerWithEmail = async (
  email: string,
  password: string,
  displayName: string
) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile
    await updateProfile(result.user, { displayName });
    
    // Create user document
    await setDoc(doc(db, 'users', result.user.uid), {
      displayName,
      email,
      provider: 'email',
      createdAt: new Date().toISOString(),
      progress: {
        'sap-ewm': { completedTopics: 0, totalTopics: 120, lastActivity: null },
        'ai-ml': { completedTopics: 0, totalTopics: 100, lastActivity: null },
        'arabic': { completedTopics: 0, totalTopics: 40, lastActivity: null },
        'german': { completedTopics: 0, totalTopics: 40, lastActivity: null }
      }
    });
    
    console.log('✅ Registered with email:', email);
    return result.user;
  } catch (error: any) {
    console.error('❌ Registration failed:', error.message);
    throw error;
  }
};

// Email/Password Login
export const loginWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    console.log('✅ Logged in with email:', email);
    return result.user;
  } catch (error: any) {
    console.error('❌ Login failed:', error.message);
    throw error;
  }
};
