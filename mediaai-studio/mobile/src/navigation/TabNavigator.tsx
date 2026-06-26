// navigation/TabNavigator.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Navigation par onglets si le cahier des charges de votre groupe le
// prévoit (ex: Accueil / Galerie / Profil), à intégrer dans AppNavigator.tsx
// via Stack.Screen ou en tant qu'écran racine.
//
//   npm install @react-navigation/bottom-tabs

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TabNavigator() {
  // TODO Membre 8 : implémenter si nécessaire selon l'arborescence retenue
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>TabNavigator — à implémenter (Membre 8)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  placeholderText: { color: '#888' },
});
