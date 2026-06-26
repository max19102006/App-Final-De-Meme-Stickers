// screens/HomeScreen.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Écran d'accueil exposant EXACTEMENT les 3 parcours du noyau central
// (Core) demandés dans le cahier des charges du prof — voir README.md
// racine, section "Les 3 parcours utilisateur du cahier des charges".
// Garder ces 3 libellés tels quels dans l'interface (le correcteur les
// recherchera explicitement à la démonstration) :
//
//   1. "Context Reader"   → champ texte → semanticEditService (Membre 1)
//   2. "Voice-to-Meme"     → enregistrement vocal → sttService (Membre 2)
//                             puis semanticEditService (Membre 1)
//   3. "Status Remixer"    → import galerie (MediaPicker) → CanvasEditor (Membre 3)
//
// Suggestion de structure :
//
// function HomeScreen({ navigation }) {
//   return (
//     <View>
//       <Text>MediaAI Studio</Text>
//
//       <TouchableOpacity onPress={() => navigation.navigate('ContextReader')}>
//         <Text>Context Reader</Text>
//         <Text>Colle une discussion, l'IA en fait un meme</Text>
//       </TouchableOpacity>
//
//       <TouchableOpacity onPress={() => navigation.navigate('VoiceToMeme')}>
//         <Text>Voice-to-Meme</Text>
//         <Text>Enregistre un vocal, obtiens un meme sous-titré</Text>
//       </TouchableOpacity>
//
//       <TouchableOpacity onPress={() => navigation.navigate('Editor', { mode: 'status-remixer' })}>
//         <Text>Status Remixer</Text>
//         <Text>Importe une image, ajoute du texte et des retouches IA</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }
//
// Les écrans "ContextReader" et "VoiceToMeme" peuvent être de simples
// écrans de saisie (texte ou micro) qui, une fois la requête API
// terminée (voir services/apiClient.ts), redirigent vers EditorScreen
// (Membre 3) avec l'image résultat en `initialMediaUri` pour permettre
// une édition finale avant export.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  // TODO Membre 8 : implémenter l'écran d'accueil avec les 3 boutons
  // "Context Reader" / "Voice-to-Meme" / "Status Remixer" (voir suggestion ci-dessus)
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>HomeScreen — à implémenter (Membre 8)</Text>
      <Text style={styles.placeholderHint}>
        3 boutons attendus : Context Reader · Voice-to-Meme · Status Remixer
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D0D0D', gap: 8 },
  placeholderText: { color: '#888' },
  placeholderHint: { color: '#555', fontSize: 12 },
});
