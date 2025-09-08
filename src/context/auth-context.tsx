'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

const levelNames = [
  'Novice', 'Apprentice', 'Adept', 'Expert', 'Master', 
  'Grandmaster', 'Legend', 'Mythic', 'Divine', 'Code God'
];

export function getLevelName(level: number): string {
  if (level >= 1 && level <= 10) {
    return levelNames[level - 1];
  }
  if (level > 10) {
    return levelNames[levelNames.length - 1];
  }
  return levelNames[0];
}

type User = {
  name: string;
  xp: number;
  level: number;
};

type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
  login: (user: Omit<User, 'xp' | 'level'>) => void;
  logout: () => void;
  addXp: (amount: number) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LEVEL_UP_XP = 1000;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData: Omit<User, 'xp' | 'level'>) => {
    const newUser = {
      ...userData,
      xp: 450,
      level: 5,
    };
    setUser(newUser);
    sessionStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
  };

  const addXp = (amount: number) => {
    setUser(currentUser => {
      if (!currentUser) return null;
      
      let newXp = currentUser.xp + amount;
      let newLevel = currentUser.level;

      if (newXp >= LEVEL_UP_XP) {
        newLevel += 1;
        newXp -= LEVEL_UP_XP;
      }

      const updatedUser = { ...currentUser, xp: newXp, level: newLevel };
      sessionStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, logout, addXp }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
