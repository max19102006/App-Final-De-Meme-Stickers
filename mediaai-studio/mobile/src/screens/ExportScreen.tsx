// screens/ExportScreen.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Capture le canvas final (react-native-view-shot) puis propose de
// sauvegarder dans la galerie du téléphone ou de partager directement
// (Share API native). La ref du canvas à capturer est créée dans
// EditorScreen.tsx (Membre 3) et doit être transmise à cet écran, par
// exemple via un contexte partagé ou en passant directement par la
// capture avant la navigation.
//
// Installation nécessaire :
//   npm install react-native-view-shot
//   npm install @react-native-camera-roll/camera-roll
//
// Exemple de flux suggéré :
//
// import { captureRef } from 'react-native-view-shot';
// import { CameraRoll } from '@react-native-camera-roll/camera-roll';
// import { Share } from 'react-native';
//
// async function exportCanvas(canvasRef) {
//   const uri = await captureRef(canvasRef, { format: 'png', quality: 1 });
//   await CameraRoll.save(uri, { type: 'photo' });
//   return uri;
// }
//
// async function shareResult(uri) {
//   await Share.share({ url: uri });
// }

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ExportScreen() {
  // TODO Membre 8 : implémenter la capture + sauvegarde + partage (voir suggestion ci-dessus)
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>ExportScreen — à implémenter (Membre 8)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D0D0D' },
  placeholderText: { color: '#888' },
});
