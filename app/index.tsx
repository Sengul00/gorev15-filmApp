// app/index.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router'; 
import { useGetMovies, Movie } from '../hooks/useGetMovies'; // <-- 1. YENİ HOOK'U IMPORT ET

// Prop tipleri (Artık 'Movie' tipini kullanabilir)
interface MovieListItemProps {
  film: Movie; // Prop olarak tüm film objesini al
}

// Film satırı bileşeni güncellendi
const MovieListItem = ({ film }: MovieListItemProps) => {
  return (
    <Link href={`/film/${film.id}`} asChild> 
      <TouchableOpacity className="flex-row items-center bg-white p-4 rounded-lg shadow-sm mb-4">
        <View className="p-3 bg-gray-100 rounded-lg">
          <Feather name="film" size={24} color="gray" />
        </View>
        <View className="flex-1 ml-4">
          <Text className="text-lg font-bold text-gray-800">{film.filmAdi}</Text>
          <Text className="text-sm text-gray-600">Tür: {film.tur}</Text>
          <Text className="text-sm text-gray-600">Puan: {film.puan}</Text>
        </View>
        <View className="flex-row items-center">
          <Text className="text-lg font-bold text-gray-700 mr-2">{film.puan}</Text>
          <Feather name="chevron-right" size={24} color="gray" />
        </View>
      </TouchableOpacity>
    </Link>
  );
};

// Ana Film Listesi Ekranı
const FilmlerEkrani = () => {
  // 2. 'useGetMovies' hook'unu çağır ve veriyi, yüklenme ve hata durumlarını al
  const { data: filmler, isLoading, error } = useGetMovies();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      
      {/* Başlık ve "+ Yeni Film" butonu (Değişiklik yok) */}
      <View className="flex-row items-center justify-between p-6">
        <Text className="text-3xl font-bold">Filmler</Text>
        <Link href="/yeni-film" asChild>
          <TouchableOpacity className="flex-row items-center bg-black px-4 py-2 rounded-lg">
            <Feather name="plus" size={20} color="white" />
            <Text className="text-white font-semibold ml-2">Yeni Film</Text>
          </TouchableOpacity>
        </Link>
      </View>
      
      {/* 3. Film Listesi (Dinamik hale getirildi) */}
      <ScrollView className="px-6">
        {/* Yüklenme durumu */}
        {isLoading && (
          <ActivityIndicator size="large" color="#000000" className="mt-10" />
        )}

        {/* Hata durumu */}
        {error && (
          <Text className="text-red-500 text-center">
            Filmler yüklenirken bir hata oluştu: {error.message}
          </Text>
        )}

        {/* Başarılı veri çekme durumu */}
        {/* Statik veriler SİLİNDİ, 'filmler' dizisi 'map' ile render ediliyor */}
        {filmler && filmler.map((film) => (
          <MovieListItem key={film.id} film={film} />
        ))}
      </ScrollView>
      
    </SafeAreaView>
  );
};

export default FilmlerEkrani;