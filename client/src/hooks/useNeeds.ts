import { useState, useEffect } from 'react';
import type { Need } from '@shared/schema';

export function useNeeds(userId?: string) {
  const [needs, setNeeds] = useState<Need[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNeeds();
  }, [userId]);

  const loadNeeds = () => {
    setLoading(true);
    try {
      const storedNeeds = JSON.parse(localStorage.getItem('needs') || '[]');
      if (userId) {
        setNeeds(storedNeeds.filter((n: Need) => n.userId === userId));
      } else {
        setNeeds(storedNeeds);
      }
    } catch (error) {
      console.error('Error loading needs:', error);
      setNeeds([]);
    } finally {
      setLoading(false);
    }
  };

  const createNeed = (need: Need) => {
    const storedNeeds = JSON.parse(localStorage.getItem('needs') || '[]');
    storedNeeds.push(need);
    localStorage.setItem('needs', JSON.stringify(storedNeeds));
    loadNeeds();
  };

  const updateNeed = (needId: string, updates: Partial<Need>) => {
    const storedNeeds = JSON.parse(localStorage.getItem('needs') || '[]');
    const index = storedNeeds.findIndex((n: Need) => n.id === needId);
    if (index !== -1) {
      storedNeeds[index] = { ...storedNeeds[index], ...updates, updatedAt: new Date().toISOString() };
      localStorage.setItem('needs', JSON.stringify(storedNeeds));
      loadNeeds();
    }
  };

  const deleteNeed = (needId: string) => {
    const storedNeeds = JSON.parse(localStorage.getItem('needs') || '[]');
    const filtered = storedNeeds.filter((n: Need) => n.id !== needId);
    localStorage.setItem('needs', JSON.stringify(filtered));
    loadNeeds();
  };

  return {
    needs,
    loading,
    createNeed,
    updateNeed,
    deleteNeed,
    refreshNeeds: loadNeeds,
  };
}
