import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { socketService } from '@/services/socket';

interface AuthContextType {
  user: any | null;
  firebaseUser: User | null;
  loading: boolean;
  setUser: (user: any) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  firebaseUser: null,
  loading: true,
  setUser: () => {},
  logout: () => {}
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem('study-group-user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        
        // Connect socket
        if (parsedUser._id) {
          socketService.connect(parsedUser._id);
        }
      } catch (error) {
        console.error('Error loading user:', error);
      }
    }

    // Set up Firebase auth listener if available
    if (auth) {
      const unsubscribe = auth.onAuthStateChanged((firebaseUser: any) => {
        setFirebaseUser(firebaseUser);
      });
      setLoading(false);
      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, []);

  const handleSetUser = (newUser: any) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem('study-group-user', JSON.stringify(newUser));
      
      // Connect socket
      if (newUser._id) {
        socketService.connect(newUser._id);
      }
    } else {
      localStorage.removeItem('study-group-user');
      socketService.disconnect();
    }
  };

  const logout = async () => {
    if (auth) {
      await auth.signOut();
    }
    setUser(null);
    setFirebaseUser(null);
    localStorage.removeItem('study-group-user');
    socketService.disconnect();
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, setUser: handleSetUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
