// navigation/AppNavigator.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Rappel des livrables attendus (voir README.md) :
//   - Navigation fonctionnelle entre tous les écrans (Stack + Tab)
//   - HomeScreen avec les deux workflows : "Créer un Sticker" / "Créer un Mème"
//
// Installation nécessaire :
//   npm install @react-navigation/native @react-navigation/native-stack
//   npm install react-native-screens react-native-safe-area-context
//
// Exemple de structure suggérée :
//
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomeScreen from '../screens/HomeScreen';
// import EditorScreen from '../screens/EditorScreen';      // déjà fourni par le Membre 3
// import GalleryScreen from '../screens/GalleryScreen';
// import ExportScreen from '../screens/ExportScreen';
//
// const Stack = createNativeStackNavigator();
//
// export default function AppNavigator() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Home">
//         <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
//         <Stack.Screen name="Editor" component={EditorScreen} options={{ title: 'Éditeur' }} />
//         <Stack.Screen name="Gallery" component={GalleryScreen} options={{ title: 'Galerie' }} />
//         <Stack.Screen name="Export" component={ExportScreen} options={{ title: 'Exporter' }} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppNavigator() {
  // TODO Membre 8 : implémenter la navigation réelle (voir suggestion ci-dessus)
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>AppNavigator — à implémenter (Membre 8)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D0D0D' },
  placeholderText: { color: '#888' },
});
