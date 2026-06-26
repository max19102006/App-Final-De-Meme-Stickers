// components/controls/TextCommandBar.tsx
// Membre 6 — Commandes Vocales & Barre de Prompt
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 6.
//
// Champ texte alternatif au micro (VoiceCommandBar) pour saisir
// directement une instruction au clavier, ex: "ajoute des lunettes otaku".
// Doit déclencher le même callback `onCommand` que VoiceCommandBar pour
// rester interchangeable côté EditorScreen.

import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface TextCommandBarProps {
  onCommand: (instruction: string) => void;
}

export default function TextCommandBar({ onCommand }: TextCommandBarProps) {
  const [value, setValue] = useState('');

  // TODO Membre 6 : peaufiner le style et la validation (ex: désactiver
  // le bouton si le champ est vide, indicateur de chargement pendant l'appel API)

  function handleSubmit() {
    if (!value.trim()) return;
    onCommand(value.trim());
    setValue('');
  }

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="Ex: ajoute des lunettes otaku"
        placeholderTextColor="#666"
        value={value}
        onChangeText={setValue}
        onSubmitEditing={handleSubmit}
      />
      <TouchableOpacity style={styles.sendButton} onPress={handleSubmit}>
        <Text style={styles.sendButtonText}>→</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
  sendButtonText: {
    color: '#fff',
    fontSize: 18,
  },
});
