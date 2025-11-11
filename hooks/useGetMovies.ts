// app/hooks/useGetMovies.ts
import { useQuery } from '@tanstack/react-query';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from 'services/firebaseConfig';

// Firestore'dan gelen verinin tipini (ve 'id'sini) tanımlayalım
export interface Movie {
  id: string; // Doküman ID'si
  filmAdi: string;
  tur: string;
  puan: number;
  posterURL: string;
  aciklama: string;
  createdAt: any; // 'Timestamp' tipini de kullanabiliriz, şimdilik 'any'
}

// Filmleri Firebase'den çeken asenkron fonksiyon
const getMovies = async (): Promise<Movie[]> => {
  // 'filmler' koleksiyonunu 'createdAt' tarihine göre 
  // azalan sırada (yeni eklenen en üstte) sorgula
  const q = query(collection(db, "filmler"), orderBy("createdAt", "desc"));

  const querySnapshot = await getDocs(q);

  const filmler: Movie[] = [];
  querySnapshot.forEach((doc) => {
    // Doküman verisini ve ID'sini birleştirip 'filmler' dizisine ekle
    filmler.push({ id: doc.id, ...doc.data() } as Movie);
  });

  return filmler;
};

// React Query 'useQuery' hook'u
export const useGetMovies = () => {
  return useQuery({
    // Bu, 'useAddMovie' hook'unda geçersiz kıldığımız (invalidate) 
    // anahtar ('key') ile aynı OLMALIDIR.
    queryKey: ['filmler'], 
    queryFn: getMovies, // Hangi fonksiyonun çalışacağını belirt
  });
};