import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type HistoryItem = {
  id: string;
  toolId: string;
  toolName: string;
  inputs: Record<string, string>;
  output: string;
  createdAt: number;
};

type AppContextType = {
  favorites: string[];
  history: HistoryItem[];
  isFavorite: (toolId: string) => boolean;
  toggleFavorite: (toolId: string) => void;
  addHistory: (item: Omit<HistoryItem, 'id' | 'createdAt'>) => void;
  deleteHistory: (id: string) => void;
  clearHistory: () => void;
};

const AppContext = createContext<AppContextType | null>(null);

const FAVORITES_KEY = '@aidth:favorites';
const HISTORY_KEY = '@aidth:history';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [favStr, histStr] = await Promise.all([
          AsyncStorage.getItem(FAVORITES_KEY),
          AsyncStorage.getItem(HISTORY_KEY),
        ]);
        if (favStr) setFavorites(JSON.parse(favStr));
        if (histStr) setHistory(JSON.parse(histStr));
      } catch {}
    })();
  }, []);

  const isFavorite = useCallback((toolId: string) => favorites.includes(toolId), [favorites]);

  const toggleFavorite = useCallback(async (toolId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId];
      AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const addHistory = useCallback(async (item: Omit<HistoryItem, 'id' | 'createdAt'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
      createdAt: Date.now(),
    };
    setHistory((prev) => {
      const next = [newItem, ...prev].slice(0, 100);
      AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const deleteHistory = useCallback(async (id: string) => {
    setHistory((prev) => {
      const next = prev.filter((h) => h.id !== id);
      AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const clearHistory = useCallback(async () => {
    setHistory([]);
    AsyncStorage.setItem(HISTORY_KEY, JSON.stringify([])).catch(() => {});
  }, []);

  return (
    <AppContext.Provider
      value={{ favorites, history, isFavorite, toggleFavorite, addHistory, deleteHistory, clearHistory }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
