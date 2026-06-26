// screens/EditorScreen.tsx
// Membre 3 — Éditeur Visuel Mobile (écran principal)
//
// Assemble le CanvasEditor + la toolbar de base. Les panneaux des
// Membres 5 (filtres), 6 (commande vocale) et 7 (texte) viennent se
// brancher ici en bas d'écran — voir les zones marquées "BRANCHEMENT".
// Le bouton d'export final (capture + sauvegarde) appartient au Membre 8
// et sera ajouté dans le header une fois sa navigation prête.

import React, { useRef } from 'react';
import { View, StyleSheet, useWindowDimensions, Image as RNImage } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { launchImageLibrary } from 'react-native-image-picker';

import CanvasEditor from '../components/editor/CanvasEditor';
import EditorToolbar from '../components/editor/EditorToolbar';
import { useEditor } from '../hooks/useEditor';
import { EditorElement } from '../types/editor.types';

/**
 * Props minimales attendues. Le Membre 8 enrichira ce type avec les
 * paramètres de navigation réels (ex: route.params.initialMediaUri
 * quand l'utilisateur arrive depuis "Importer depuis la galerie").
 */
interface EditorScreenProps {
  route?: {
    params?: {
      initialMediaUri?: string;
      initialMediaType?: 'image' | 'gif';
    };
  };
}

export default function EditorScreen({ route }: EditorScreenProps) {
  const { width } = useWindowDimensions();
  const canvasSize = { width, height: width }; // canvas carré par défaut, ajustable

  const editor = useEditor({
    canvasWidth: canvasSize.width,
    canvasHeight: canvasSize.height,
  });

  // Ref transmise au Membre 8 pour la capture d'export (react-native-view-shot)
  const canvasRef = useRef<View>(null);

  // Charger le média initial si l'écran a été ouvert depuis un import existant
  React.useEffect(() => {
    const initialUri = route?.params?.initialMediaUri;
    const initialType = route?.params?.initialMediaType ?? 'image';
    if (initialUri) {
      editor.setBackground(initialUri, initialType);
    }
  }, [route?.params?.initialMediaUri]);

  /** Ouvre la galerie pour ajouter un sticker/image libre sur le canvas. */
  async function handleAddSticker() {
    const result = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
    const asset = result.assets?.[0];
    if (!asset?.uri) return;

    const newElement: Omit<EditorElement, 'zIndex'> = {
      id: `sticker-${Date.now()}`,
      type: 'sticker',
      x: canvasSize.width / 2 - 60,
      y: canvasSize.height / 2 - 60,
      width: 120,
      height: 120,
      rotation: 0,
      scale: 1,
      data: { uri: asset.uri },
    };

    editor.addElement(newElement);
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.canvasContainer}>
        <CanvasEditor ref={canvasRef} editor={editor} />
      </View>

      <View style={styles.toolbarContainer}>
        <EditorToolbar editor={editor} onAddSticker={handleAddSticker} />
      </View>

      {/*
        BRANCHEMENT Membre 7 — Panel de texte (sert au Status Remixer
        ET au sous-titre du Voice-to-Meme) :
        <TextPanel editor={editor} canvasSize={canvasSize} />

        BRANCHEMENT Membre 5 — Panel de filtres (Status Remixer) :
        <FiltersPanel backgroundUri={editor.document.backgroundUri} onApply={...} />

        BRANCHEMENT Membre 6 — Barre de commande vocale/texte
        (déclenche le Context Reader ou le Voice-to-Meme depuis cet écran
        si l'utilisateur veut réajuster l'image générée) :
        <VoiceCommandBar onCommand={(instruction) => { ... appelle /api/ai/semantic-edit ... }} />
      */}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  canvasContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolbarContainer: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});
