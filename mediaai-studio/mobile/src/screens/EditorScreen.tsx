import React, { useRef } from 'react';
import { View, StyleSheet, useWindowDimensions, Image as RNImage } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { launchImageLibrary } from 'react-native-image-picker';

import CanvasEditor from '../components/editor/CanvasEditor';
import EditorToolbar from '../components/editor/EditorToolbar';
import { useEditor } from '../hooks/useEditor';
import { EditorElement } from '../types/editor.types';

// IMPORTATION DES COMPOSANTS DU MEMBRE 6
import TextCommandBar from '../components/controls/TextCommandBar';
import { VoiceCommandBar } from '../components/controls/VoiceCommandBar';

interface EditorScreenProps {
  route: {
    params?: {
      initialMediaUri?: string;
      initialMediaType?: 'image' | 'gif';
    };
  };
}

export default function EditorScreen({ route }: EditorScreenProps) {
  const { width } = useWindowDimensions();
  const canvasSize = { width, height: width };

  const editor = useEditor({
    canvasWidth: canvasSize.width,
    canvasHeight: canvasSize.height,
  });

  const canvasRef = useRef<View>(null);

  React.useEffect(() => {
    const initialUri = route?.params?.initialMediaUri;
    const initialType = route?.params?.initialMediaType ?? 'image';
    if (initialUri) {
      editor.setBackground(initialUri, initialType);
    }
  }, [route?.params?.initialMediaUri]);

  const handleAddSticker = async () => {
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
      //@ts-ignore
      uri: asset.uri,
      scale: 1,
      rotation: 0,
    };

    editor.addElement(newElement);
  };

  // FONCTION DE MISE À JOUR DE L'IMAGE POUR LE MEMBRE 6
  const handleUpdateImage = (newUri: string) => {
    editor.setBackground(newUri, 'image');
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.canvasContainer}>
        <CanvasEditor ref={canvasRef} editor={editor} />
      </View>

      <View style={styles.toolbarContainer}>
        <EditorToolbar editor={editor} onAddSticker={handleAddSticker} />
      </View>

      {/* BRANCHEMENT Membre 6 - Barre de commande clavier + vocale */}
      <View style={styles.commandContainer}>
        <TextCommandBar 
          currentImageUri={editor.document?.backgroundUri || null} 
          onUpdateImage={handleUpdateImage} 
        />
        <VoiceCommandBar 
          currentImageUri={editor.document?.backgroundUri || null} 
          onUpdateImage={handleUpdateImage} 
        />
      </View>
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
  commandContainer: {
    position: 'absolute',
    bottom: 110, // Positionné juste au-dessus de la toolbar pour ne rien chevaucher
    left: 16,
    right: 16,
    gap: 10,
  },
});