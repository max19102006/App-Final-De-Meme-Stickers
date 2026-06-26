// components/import-export/MediaPicker.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Bouton réutilisable qui ouvre la galerie du téléphone et renvoie le
// média sélectionné (image ou GIF) à l'écran appelant (typiquement
// HomeScreen ou EditorScreen, Membre 3).
//
// Installation nécessaire :
//   npm install react-native-image-picker
//
// Exemple d'implémentation :
//
// import { launchImageLibrary } from 'react-native-image-picker';
//
// interface MediaPickerProps {
//   onSelect: (uri: string, type: 'image' | 'gif') => void;
// }
//
// export default function MediaPicker({ onSelect }: MediaPickerProps) {
//   async function pick() {
//     const result = await launchImageLibrary({ mediaType: 'mixed', selectionLimit: 1 });
//     const asset = result.assets?.[0];
//     if (!asset?.uri) return;
//     const type = asset.type?.includes('gif') ? 'gif' : 'image';
//     onSelect(asset.uri, type);
//   }
//
//   return (
//     <TouchableOpacity onPress={pick}>
//       <Text>Importer depuis la galerie</Text>
//     </TouchableOpacity>
//   );
// }

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface MediaPickerProps {
  onSelect: (uri: string, type: 'image' | 'gif') => void;
}

export default function MediaPicker({ onSelect }: MediaPickerProps) {
  // TODO Membre 8 : implémenter avec react-native-image-picker (voir suggestion ci-dessus)
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>MediaPicker — à implémenter (Membre 8)</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { padding: 12, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 8 },
  buttonText: { color: '#888', fontSize: 12, textAlign: 'center' },
});
