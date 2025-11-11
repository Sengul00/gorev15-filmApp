// app/yeni-film.tsx
import React, { useState } from 'react'; // <-- useState eklendi
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, TextInput, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import CategoryPicker from './compenents/CategoryPicker';
import { useAddMovie } from '../hooks/useAddMovie'; // <-- 3. Adımda oluşturduğumuz hook

// Prop tipleri
interface FormInputProps {
  label: string;
  placeholder: string;
  value: string; // <-- Artık 'value' alıyor
  onChangeText: (text: string) => void; // <-- Artık 'onChangeText' alıyor
  optional?: boolean;
  isTextArea?: boolean;
}

// FormInput bileşeni güncellendi
const FormInput = ({ 
  label, 
  placeholder, 
  value, 
  onChangeText, 
  optional = false, 
  isTextArea = false 
}: FormInputProps) => (
  <View className="mb-4">
    <Text className="text-base font-semibold text-gray-700 mb-2">
      {label}
      {optional ? <Text className="font-normal text-gray-500"> (optional)</Text> : <Text className="text-red-500"> *</Text>}
    </Text>
    
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      multiline={isTextArea}
      numberOfLines={isTextArea ? 4 : 1}
      className={`
        w-full bg-gray-100 border border-gray-300 rounded-lg p-4 text-base
        ${isTextArea ? 'h-32 text-top' : 'h-14'}
      `}
      style={isTextArea ? { textAlignVertical: 'top' } : {}}
    />
  </View>
);

// Ana Form Ekranı
const YeniFilmEkrani = () => {
  const router = useRouter(); 
  
  const [filmAdi, setFilmAdi] = React.useState('');
  const [tur, setTur] = React.useState('Aksiyon'); // 'tur' state'i artık Picker'ı kontrol edecek
  const [puan, setPuan] = React.useState('');
  const [posterURL, setPosterURL] = React.useState('');
  const [aciklama, setAciklama] = React.useState('');

  const { mutate: addMovie, isPending } = useAddMovie(); 

  // 2. Seçilebilecek kategorilerin listesi
  const kategoriler = ['Aksiyon', 'Komedi', 'Macera', 'Gerilim', 'Gizem', 'Animasyon', 'Bilim Kurgu', 'Dram', 'Korku'];

  const handleKaydet = () => {
    if (!filmAdi || !tur || !puan) {
      Alert.alert('Hata', 'Lütfen * ile işaretli alanları doldurun.');
      return;
    }
    
    addMovie({
      filmAdi,
      tur, // 'tur' state'i Picker'dan gelen güncel değeri alacak
      puan,
      posterURL,
      aciklama,
    });
  };
  
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center p-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-semibold ml-4">Yeni Film Ekle</Text>
      </View>
      
      <ScrollView className="p-6">
        <FormInput 
          label="Film Adı" 
          placeholder="Jumanji..." 
          value={filmAdi}
          onChangeText={setFilmAdi}
        />
        
        {/* --- 2. DEĞİŞİKLİK: 'Picker' YERİNE 'CategoryPicker' --- */}
        <CategoryPicker
          label="Tür (select)"
          categories={kategoriler}
          selectedValue={tur}
          onValueChange={setTur}
        />
        {/* ----------------------------------------------- */}

        <FormInput 
          label="Puan (0-10)" 
          placeholder="8,2" 
          value={puan}
          onChangeText={setPuan}
        />
        <FormInput 
          label="Poster URL" 
          placeholder="https://..." 
          value={posterURL}
          onChangeText={setPosterURL}
          optional={true} 
        />
        <FormInput 
          label="Açıklama" 
          placeholder="Filmin konusu..." 
          value={aciklama}
          onChangeText={setAciklama}
          isTextArea={true} 
        />
        
        <TouchableOpacity 
          className={`w-full py-4 rounded-lg items-center mt-4 ${isPending ? 'bg-gray-400' : 'bg-gray-800'}`}
          onPress={handleKaydet}
          disabled={isPending} 
        >
          <Text className="text-white text-lg font-bold">
            {isPending ? 'Kaydediliyor...' : 'Kaydet'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default YeniFilmEkrani;