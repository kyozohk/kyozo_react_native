import React, { createContext, useState, useCallback, useEffect, useContext, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { getUserPets, Pet } from '../services/petService';

interface PetContextType {
  pets: Pet[];
  refreshPets: () => Promise<void>;
  activePet: Pet | null;
  setActivePet: (pet: Pet) => void;
  petsChecked: boolean;
  petsLoading: boolean;
}

export const PetContext = createContext<PetContextType>({
  pets: [],
  refreshPets: async () => {},
  activePet: null,
  setActivePet: () => {},
  petsChecked: false,
  petsLoading: false,
});

export function PetProvider({ children }: { children: ReactNode }) {
  const { user, profile } = useAuth();
  const [pets, setPets] = useState<Pet[]>([]);
  const [activePet, setActivePet] = useState<Pet | null>(null);
  const [petsLoading, setPetsLoading] = useState(false);
  const [petsChecked, setPetsChecked] = useState(false);

  const refreshPets = useCallback(async () => {
    if (!user) return;
    try {
      const userPets = await getUserPets(user.uid);
      setPets(userPets);
      if (userPets.length > 0) {
        // Keep current active pet if still in list, otherwise pick first
        setActivePet((prev) => {
          if (prev && userPets.find((p) => p.id === prev.id)) return prev;
          return userPets[0];
        });
      } else {
        setActivePet(null);
      }
    } catch (error) {
      console.error('Failed to fetch pets:', error);
    }
  }, [user]);

  useEffect(() => {
    if (user && profile?.profileComplete && !petsChecked) {
      setPetsLoading(true);
      refreshPets().finally(() => {
        setPetsLoading(false);
        setPetsChecked(true);
      });
    }
    if (!user) {
      setPets([]);
      setActivePet(null);
      setPetsChecked(false);
    }
  }, [user, profile?.profileComplete]);

  return (
    <PetContext.Provider
      value={{ pets, refreshPets, activePet, setActivePet, petsChecked, petsLoading }}
    >
      {children}
    </PetContext.Provider>
  );
}

export function usePets() {
  return useContext(PetContext);
}
