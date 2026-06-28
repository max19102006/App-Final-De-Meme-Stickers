import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useCommand } from '../../hooks/useCommand';

interface TextCommandBarProps {
  currentImageUri: string | null;
  onUpdateImage: (newUri: string) => void;
}

export default function TextCommandBar({ currentImageUri, onUpdateImage }: TextCommandBarProps) {
  const [value, setValue] = useState('');
  const { sendCommand, isProcessing, error } = useCommand(currentImageUri);

  const handleSubmit = async () => {
    if (!value.trim() || isProcessing) return;

    // Envoi de la commande texte à l'API via notre hook
    const newImageResult = await sendCommand(value.trim());
    if (newImageResult) {
      onUpdateImage(newImageResult); // Met à jour l'image globale du projet
      setValue(''); // Vide le champ après succès
    }
  };

  return (
    <View style={styles.container}>
      {error && <Text style={styles.errorText}>{error}</Text>}
      
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Ex: ajoute des lunettes otaku"
          placeholderTextColor="#666"
          value={value}
          onChangeText={setValue}
          editable={!isProcessing}
          onSubmitEditing={handleSubmit}
        />
        
        <TouchableOpacity 
          style={[styles.sendButton, (!value.trim() || isProcessing) && styles.disabledButton]} 
          onPress={handleSubmit}
          disabled={!value.trim() || isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.sendButtonText}>➔</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#fff',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4F8EF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: '#3a3a3a',
    opacity: 0.6,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginBottom: 6,
    textAlign: 'center',
  },
});