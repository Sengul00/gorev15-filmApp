// app/hooks/useAddMovie.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { collection, addDoc } from 'firebase/firestore';
import { db } from 'services/firebaseConfig'; // 1. Adımda oluşturduğumuz dosya
import { useRouter } from 'expo-router';

// Formdan gelecek verinin tipini tanımlayalım
interface NewMovieData {
  filmAdi: string;
  tur: string;
  puan: string; // Şimdilik string alalım, Firestore'a kaydederken number'a çevirebiliriz
  posterURL: string;
  aciklama: string;
}

// Yeni film ekleme fonksiyonu
const addMovie = async (newMovie: NewMovieData) => {
  try {
    // 'filmler' koleksiyonuna yeni bir doküman ekle
    const docRef = await addDoc(collection(db, "filmler"), {
      ...newMovie,
      puan: parseFloat(newMovie.puan) || 0, // Puanı sayıya çevir
      createdAt: new Date(), // Ekleme tarihini kaydet
    });
    return docRef;
  } catch (e) {
    console.error("Film eklenirken hata: ", e);
    throw new Error("Film eklenemedi");
  }
};

// React Query 'useMutation' hook'u
export const useAddMovie = () => {
  const queryClient = useQueryClient(); // Veriyi tazelemek için
  const router = useRouter(); // Başarı sonrası geri dönmek için

  return useMutation({
    mutationFn: addMovie, // Hangi fonksiyonun çalışacağını belirt
    onSuccess: () => {
      // Ekleme başarılı olursa...
      // 1. Film listesi sorgusunu 'eski' olarak işaretle (tekrar çekilsin)
      queryClient.invalidateQueries({ queryKey: ['filmler'] });
      // 2. Ana sayfaya geri dön
      router.back();
    },
    onError: (error) => {
      // Hata olursa...
      console.error(error);
      alert("Bir hata oluştu: " + error.message);
    }
  });
};