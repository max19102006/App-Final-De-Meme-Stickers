// screens/GalleryScreen.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Écran de sélection d'un média depuis la galerie du téléphone, ou
// historique des créations déjà exportées. Utilise MediaPicker
// (composants/import-export/MediaPicker.tsx) pour le bouton d'import.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function GalleryScreen() {
  // TODO Membre 8 : implémenter l'écran galerie
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>GalleryScreen — à implémenter (Membre 8)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D0D0D' },
  placeholderText: { color: '#888' },
});
