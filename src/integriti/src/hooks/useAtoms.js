import { useState, useEffect } from 'react';
import { atomsService } from '../services/atomsService';

// Custom hook for managing shell atoms
export const useAtoms = () => {
  const [atoms, setAtoms] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAtoms = async () => {
      try {
        setLoading(true);
        setError(null);
        const loadedAtoms = await atomsService.loadAtoms();
        setAtoms(loadedAtoms);
      } catch (err) {
        setError(err);
        console.error('Failed to load atoms:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAtoms();
  }, []);

  return { atoms, loading, error };
};
