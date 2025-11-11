// app/hooks/useGetMovieById.ts
import { useQuery } from '@tanstack/react-query';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { Movie } from './useGetMovies'; // Önceki hook'taki Movie tipini alıyoruz

// ID'ye göre tek bir film çeken fonksiyon
const getMovieById = async (id: string): Promise<Movie | null> => {
  if (!id) return null; // ID yoksa istek atma

  try {
    const docRef = doc(db, "filmler", id); // ID'ye göre doküman referansı
    const docSnap = await getDoc(docRef); // Dokümanı çek

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Movie;
    } else {
      console.warn("Bu ID'ye sahip bir film bulunamadı:", id);
      return null;
    }
  } catch (e) {
    console.error("Film çekilirken hata: ", e);
    throw new Error("Film verisi alınamadı");
  }
};

// React Query 'useQuery' hook'u
export const useGetMovieById = (id: string) => {
  return useQuery({
    // queryKey artık dinamik. ['film', 'ID_DEGERI'] şeklinde olacak
    queryKey: ['film', id], 
    queryFn: () => getMovieById(id),
    enabled: !!id, // 'id' mevcutsa sorguyu çalıştır
  });
};