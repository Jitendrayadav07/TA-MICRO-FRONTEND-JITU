import { useState, useEffect } from 'react';

// Hook for micro frontends to load shell atoms via Module Federation
export const useAtoms = () => {
  const [atoms, setAtoms] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAtoms = async () => {
      try {
        setLoading(true);
        setError(null);
        const atomsModule = await import('shell/atoms');
        setAtoms(atomsModule);
      } catch (err) {
        setError(err);
        console.error('Failed to load shell atoms:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAtoms();
  }, []);

  return { atoms, loading, error };
};
