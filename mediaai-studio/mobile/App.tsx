// App.tsx
// Point d'entrée de l'application mobile.
//
// ⚠️ Le Membre 8 remplacera le rendu direct de EditorScreen par
// <AppNavigator /> une fois sa navigation prête. En attendant, ce
// fichier permet à toute l'équipe de lancer l'app et de voir l'éditeur
// fonctionner immédiatement pour les tests d'intégration.

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import EditorScreen from './src/screens/EditorScreen';
// import AppNavigator from './src/navigation/AppNavigator'; // BRANCHEMENT Membre 8

export default function App() {
  return (
    <SafeAreaProvider>
      <EditorScreen />
      {/* <AppNavigator /> — décommenter une fois la navigation du Membre 8 prête */}
    </SafeAreaProvider>
  );
}
