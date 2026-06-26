// components/controls/VoiceCommandBar.tsx
// Membre 6 — Commandes Vocales & Barre de Prompt
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 6.
//
// Rappel des livrables attendus (voir README.md) :
//   - Bouton micro qui écoute et affiche la transcription en temps réel
//   - Champ texte alternatif pour taper la commande manuellement
//   - Animation visuelle pendant l'écoute (onde / pulse)
//   - Envoi automatique de la commande à l'API après validation
//
// Dépendances déjà disponibles que vous pouvez utiliser directement :
//   - hooks/useVoiceRecognition.ts (squelette fourni, à compléter avec
//     @react-native-voice/voice)
//   - services/apiClient.ts → requestSemanticEdit(image, instruction)
//     (déjà implémenté par le Membre 1, branche directement votre commande
//     finale vers l'édition sémantique)
//
// Exemple d'utilisation prévue dans EditorScreen.tsx (Membre 3) :
//   <VoiceCommandBar onCommand={(instruction) => requestSemanticEdit(currentImage, instruction)} />

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface VoiceCommandBarProps {
  onCommand: (instruction: string) => void;
}

export default function VoiceCommandBar({ onCommand }: VoiceCommandBarProps) {
  // TODO Membre 6 : implémenter micro + transcription temps réel + champ texte

  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>VoiceCommandBar — à implémenter (Membre 6)</Text>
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
