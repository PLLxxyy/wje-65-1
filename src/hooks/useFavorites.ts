import { useState, useEffect, useCallback } from 'react';
import { UserFavorites } from '../types';

const STORAGE_KEY = 'vegetable_favorites';
const DEFAULT_FAVORITES: UserFavorites = {
  loved: [],
  wantToTry: [],
  notes: {},
};

function loadFavorites(): UserFavorites {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        loved: Array.isArray(parsed.loved) ? parsed.loved : [],
        wantToTry: Array.isArray(parsed.wantToTry) ? parsed.wantToTry : [],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      };
    }
  } catch {
    return DEFAULT_FAVORITES;
  }
  return DEFAULT_FAVORITES;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<UserFavorites>(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addToLoved = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      loved: prev.loved.includes(id) ? prev.loved : [...prev.loved, id],
    }));
  }, []);

  const removeFromLoved = useCallback((id: string, keepNote = false) => {
    setFavorites(prev => {
      const newNotes = keepNote ? prev.notes : { ...prev.notes };
      if (!keepNote && !prev.wantToTry.includes(id)) {
        delete newNotes[id];
      }
      return {
        ...prev,
        loved: prev.loved.filter(item => item !== id),
        notes: newNotes,
      };
    });
  }, []);

  const addToWantToTry = useCallback((id: string) => {
    setFavorites(prev => ({
      ...prev,
      wantToTry: prev.wantToTry.includes(id) ? prev.wantToTry : [...prev.wantToTry, id],
    }));
  }, []);

  const removeFromWantToTry = useCallback((id: string, keepNote = false) => {
    setFavorites(prev => {
      const newNotes = keepNote ? prev.notes : { ...prev.notes };
      if (!keepNote && !prev.loved.includes(id)) {
        delete newNotes[id];
      }
      return {
        ...prev,
        wantToTry: prev.wantToTry.filter(item => item !== id),
        notes: newNotes,
      };
    });
  }, []);

  const toggleLoved = useCallback((id: string) => {
    setFavorites(prev => {
      const isCurrentlyLoved = prev.loved.includes(id);
      const newLoved = isCurrentlyLoved
        ? prev.loved.filter(item => item !== id)
        : [...prev.loved, id];
      const newNotes = { ...prev.notes };
      if (isCurrentlyLoved && !prev.wantToTry.includes(id)) {
        delete newNotes[id];
      }
      return {
        ...prev,
        loved: newLoved,
        notes: newNotes,
      };
    });
  }, []);

  const toggleWantToTry = useCallback((id: string) => {
    setFavorites(prev => {
      const isCurrentlyWantToTry = prev.wantToTry.includes(id);
      const newWantToTry = isCurrentlyWantToTry
        ? prev.wantToTry.filter(item => item !== id)
        : [...prev.wantToTry, id];
      const newNotes = { ...prev.notes };
      if (isCurrentlyWantToTry && !prev.loved.includes(id)) {
        delete newNotes[id];
      }
      return {
        ...prev,
        wantToTry: newWantToTry,
        notes: newNotes,
      };
    });
  }, []);

  const isLoved = useCallback((id: string) => favorites.loved.includes(id), [favorites.loved]);

  const isWantToTry = useCallback((id: string) => favorites.wantToTry.includes(id), [favorites.wantToTry]);

  const clearAll = useCallback(() => {
    setFavorites(DEFAULT_FAVORITES);
  }, []);

  const getNote = useCallback((id: string): string => {
    return favorites.notes[id] || '';
  }, [favorites.notes]);

  const setNote = useCallback((id: string, note: string) => {
    setFavorites(prev => ({
      ...prev,
      notes: {
        ...prev.notes,
        [id]: note.trim(),
      },
    }));
  }, []);

  const removeNote = useCallback((id: string) => {
    setFavorites(prev => {
      const newNotes = { ...prev.notes };
      delete newNotes[id];
      return {
        ...prev,
        notes: newNotes,
      };
    });
  }, []);

  return {
    loved: favorites.loved,
    wantToTry: favorites.wantToTry,
    notes: favorites.notes,
    addToLoved,
    removeFromLoved,
    addToWantToTry,
    removeFromWantToTry,
    toggleLoved,
    toggleWantToTry,
    isLoved,
    isWantToTry,
    getNote,
    setNote,
    removeNote,
    clearAll,
  };
}

export default useFavorites;
