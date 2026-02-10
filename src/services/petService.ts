import Constants from 'expo-constants';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  deleteDoc,
  query,
  where,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../config/firebase';

const API_BASE = Constants.expoConfig?.extra?.apiBaseUrl || 'https://kyozoo-website-ivory.vercel.app';

export interface Pet {
  id: string;
  userId: string;
  name: string;
  breed: string;
  type: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
  age: string;
  birthday: string;
  weight: string;
  color: string;
  gender: string;
  imageUrl?: string;
  careNotes?: string;
  createdAt: string;
}

export interface BreedAnalysis {
  breed: string;
  type: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
  color: string;
  estimatedAge: string;
  gender: string;
  weight: string;
  careNotes: string;
  confidence: number;
}

const FALLBACK_RESULT: BreedAnalysis = {
  breed: 'Unknown',
  type: 'other',
  color: 'Unknown',
  estimatedAge: 'Unknown',
  gender: 'Unknown',
  weight: 'Unknown',
  careNotes: 'Please consult your veterinarian for specific care advice.',
  confidence: 0,
};

export async function analyzeBreedWithGemini(imageBase64: string): Promise<BreedAnalysis> {
  try {
    const response = await fetch(`${API_BASE}/api/mobile/gemini-analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64 }),
    });

    if (!response.ok) {
      console.error('Gemini API error:', response.status);
      return FALLBACK_RESULT;
    }

    const result = await response.json();
    if (result.success && result.data) {
      return result.data;
    }

    return FALLBACK_RESULT;
  } catch (error: any) {
    console.error('Breed analysis failed:', error.message);
    return FALLBACK_RESULT;
  }
}

export async function getUserPets(userId: string): Promise<Pet[]> {
  const petsRef = collection(db, 'pets');
  const q = query(petsRef, where('userId', '==', userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Pet));
}

async function uploadPetImage(userId: string, petId: string, base64: string): Promise<string> {
  const storageRef = ref(storage, `pets/${userId}/${petId}.jpg`);

  // Convert base64 to blob
  const response = await fetch(`data:image/jpeg;base64,${base64}`);
  const blob = await response.blob();

  await uploadBytes(storageRef, blob, { contentType: 'image/jpeg' });
  return getDownloadURL(storageRef);
}

export async function addPet(
  pet: Omit<Pet, 'id' | 'createdAt'>,
  imageBase64?: string,
): Promise<Pet> {
  const petsRef = collection(db, 'pets');
  const newDocRef = doc(petsRef);
  const petId = newDocRef.id;

  // Upload image to Firebase Storage if provided
  let imageUrl = pet.imageUrl;
  if (imageBase64) {
    try {
      imageUrl = await uploadPetImage(pet.userId, petId, imageBase64);
    } catch (error) {
      console.warn('Failed to upload pet image:', error);
    }
  }

  const newPet: Pet = {
    ...pet,
    id: petId,
    imageUrl,
    createdAt: new Date().toISOString(),
  };
  await setDoc(newDocRef, newPet);
  return newPet;
}

export async function deletePet(petId: string): Promise<void> {
  await deleteDoc(doc(db, 'pets', petId));
}
