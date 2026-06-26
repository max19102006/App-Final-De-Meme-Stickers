// components/panels/FiltersPanel.tsx
// Membre 5 — Filtres, Effets Visuels & Traitement d'image
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 5.
//
// Rappel des livrables attendus (voir README.md) :
//   - Panel de filtres scrollable avec aperçu miniature en temps réel
//   - Minimum 8 filtres différents fonctionnels
//   - Support des GIFs animés (filtre appliqué sur chaque frame)
//   - Appel à POST /api/image/filter pour les traitements lourds (voir docs/api.md)
//
// Ce composant est destiné à être branché dans EditorScreen.tsx (Membre 3) :
//   <FiltersPanel backgroundUri={editor.document.backgroundUri} onApply={(uri) => editor.setBackground(uri, 'image')} />
//
// Pour l'aperçu temps réel léger (avant validation), privilégier un
// traitement CSS/Shader côté client (ex: react-native-color-matrix-image-filters)
// et réserver l'appel backend (/api/image/filter) au moment de la validation
// définitive du filtre, pour ne pas spammer le serveur à chaque frame.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface FiltersPanelProps {
  backgroundUri: string | null;
  onApply: (resultUri: string) => void;
}

export default function FiltersPanel({ backgroundUri, onApply }: FiltersPanelProps) {
  // TODO Membre 5 : implémenter la liste de filtres + aperçu + appel API

  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>FiltersPanel — à implémenter (Membre 5)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
  },
  placeholderText: {
    color: '#888',
    fontSize: 12,
    textAlign: 'center',
  },
});
