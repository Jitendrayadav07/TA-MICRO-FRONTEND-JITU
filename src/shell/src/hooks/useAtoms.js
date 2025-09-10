import { useState, useEffect } from 'react';

// Hook for managing shell atoms - this is used internally by the shell
// For micro frontends, they should import useAtoms from 'shell/atoms'
export const useAtoms = () => {
  const [atoms, setAtoms] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAtoms = async () => {
      try {
        setLoading(true);
        setError(null);
        // For the shell itself, we can directly import the atoms
        // This avoids circular dependency issues
        const atomsModule = await import('../atoms');
        setAtoms(atomsModule);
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

// This is the version that micro frontends should use
// It imports from the shell via Module Federation
export const useAtomsForMicrofrontend = () => {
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
