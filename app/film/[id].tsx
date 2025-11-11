// app/film/[id].tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, ActivityIndicator, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGetMovieById } from '../../hooks/useGetMovieById'; // <-- 1. YENİ HOOK IMPORT EDİLDİ

const FilmDetayEkrani = () => {
  const router = useRouter(); 
  const { id } = useLocalSearchParams(); // <-- 2. Sayfanın 'id'sini al (örn: "1")
  
  // 3. Bu 'id' ile veritabanından o filmi çek
  const { data: film, isLoading, error } = useGetMovieById(id as string);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header (Geri tuşu aktif) */}
      <View className="flex-row items-center p-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2"> 
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-semibold ml-4">Film Detayı</Text>
      </View>
      
      {/* 4. Yüklenme ve Hata Durumları */}
      {isLoading && (
        <ActivityIndicator size="large" className="mt-20" />
      )}
      {error && (
        <Text className="text-red-500 text-center mt-10">Hata: {error.message}</Text>
      )}

      {/* 5. VERİ GELDİYSE GÖSTER */}
      {film && (
        <ScrollView className="p-6">
          <View className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden">
            {/* 2. film.posterURL'i varsa <Image> bileşenini göster */}
            {film.posterURL ? (
              <Image 
                // 'source' prop'u URI (link) olarak 'posterURL'i alır
                source={{ uri: film.posterURL }} 
                // 'object-cover' resmin esnemeden alanı doldurmasını sağlar
                className="w-full h-full object-cover" 
              />
            ) : (
              // URL yoksa placeholder (yer tutucu) göster
              <View className="flex-1 items-center justify-center">
                <Text className="text-gray-500">Poster Alanı</Text>
              </View>
            )}
          </View>
          
          {/* STATİK VERİ SİLİNDİ, 'film' objesinden gelenler yazıldı */}
          <Text className="text-2xl font-bold mt-6">{film.filmAdi}</Text>
          <Text className="text-md text-gray-600 mt-1">Tür: {film.tur}</Text>
          <Text className="text-md text-gray-600">Süre: 1s 59dk</Text> 
          
          <View className="flex-row items-center mt-2">
            <Feather name="star" size={20} color="#F59E0B" />
            <Text className="text-lg font-bold ml-1">{film.puan} / 10</Text>
          </View>
          
          <Text className="text-lg font-semibold mt-6 mb-2">Açıklama:</Text>
          <Text className="text-base text-gray-700 leading-6">
            {film.aciklama}
          </Text>
          
          {/* Butonlar (Henüz işlevleri yok) */}
          <View className="flex-row mt-8 space-x-4">
            <TouchableOpacity className="flex-1 bg-gray-100 border border-gray-300 py-3 rounded-lg items-center">
              <Text className="text-base font-semibold">Düzenle</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-red-600 py-3 rounded-lg items-center">
              <Text className="text-base font-semibold text-white">Sil</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};
export default FilmDetayEkrani;