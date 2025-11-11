// app/components/CategoryPicker.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Button, SafeAreaView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Feather } from '@expo/vector-icons';

// Prop tipleri
interface PickerProps {
  selectedValue: string;
  onValueChange: (value: string) => void;
  categories: string[];
  label: string;
}

const CategoryPicker = ({ selectedValue, onValueChange, categories, label }: PickerProps) => {
  // Modal'ın görünürlüğünü kontrol eden state
  const [modalVisible, setModalVisible] = useState(false);

  // "Bitti" demeden önce geçici olarak seçilen değeri tutar
  const [tempValue, setTempValue] = useState(selectedValue);

  // "Bitti" butonuna basıldığında
  const handleDone = () => {
    onValueChange(tempValue); // Ana state'i güncelle
    setModalVisible(false); // Modalı kapat
  };

  // "İptal" butonuna basıldığında
  const handleCancel = () => {
    setModalVisible(false); // Sadece modalı kapat
  };

  return (
    <View className="mb-4">
      {/* Etiket (Label) */}
      <Text className="text-base font-semibold text-gray-700 mb-2">
        {label} <Text className="text-red-500">*</Text>
      </Text>

      {/* 1. SAHTE INPUT (Basit Select Görüntüsü) */}
      <TouchableOpacity
        // Tıpkı 'FormInput' gibi stilize edildi
        className="flex-row items-center justify-between w-full bg-gray-100 border border-gray-300 rounded-lg p-4 h-14"
        // Basıldığında modalı açar
        onPress={() => {
          setTempValue(selectedValue); // Modalı açarken geçici değeri ayarla
          setModalVisible(true);
        }}
      >
        <Text className="text-base">{selectedValue}</Text>
        <Feather name="chevron-down" size={20} color="gray" />
      </TouchableOpacity>

      {/* 2. MODAL (Alttan Açılan Pencere) */}
      <Modal
        transparent={true} // Arka planı karartmak için
        visible={modalVisible}
        animationType="slide" // Alttan kayarak gelir
        onRequestClose={handleCancel}
      >
        {/* Karartma Katmanı */}
        <View className="flex-1 justify-end bg-black/50">
          {/* Beyaz Pencere Alanı */}
          <SafeAreaView className="bg-gray-100 rounded-t-xl">
            {/* Bitti ve İptal Butonları */}
            <View className="flex-row justify-between bg-white px-4 py-2 border-b border-gray-200">
              <Button title="İptal" onPress={handleCancel} color="#FF3B30" />
              <Button title="Bitti" onPress={handleDone} />
            </View>

            {/* 3. GERÇEK PICKER (Artık modalın içinde) */}
            <Picker
              selectedValue={tempValue}
              onValueChange={(itemValue) => setTempValue(itemValue)}
            >
              {categories.map((kategori) => (
                <Picker.Item key={kategori} label={kategori} value={kategori} />
              ))}
            </Picker>
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
};

export default CategoryPicker;