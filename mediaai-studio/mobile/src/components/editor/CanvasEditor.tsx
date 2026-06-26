// components/editor/CanvasEditor.tsx
// Membre 3 — Éditeur Visuel Mobile
//
// Composant central : affiche le média de fond (image/GIF) et superpose
// tous les éléments (texte, stickers, images). C'est ce composant qui
// est capturé par react-native-view-shot pour l'export final (Membre 8).
//
// ⚠️ NOTE D'INTÉGRATION IMPORTANTE :
// Le TextElement du Membre 7 gère DÉJÀ son propre drag/resize/rotate en
// interne via PanResponder (voir components/editor/TextElement.tsx).
// On ne l'enveloppe donc PAS dans DraggableElement (qui utilise
// react-native-gesture-handler) pour éviter un conflit de gestionnaires
// de gestes sur la même vue. DraggableElement reste utilisé uniquement
// pour les stickers/images gérés par le Membre 3.
//
// Les données du texte (TextElementData) restent stockées comme `data`
// dans un EditorElement de type 'text' pour bénéficier de l'undo/redo
// commun, mais c'est TextElement qui pilote sa propre géométrie au
// quotidien — `onUpdate` redescend simplement dans `commitElementChange`.

import React, { forwardRef } from 'react';
import { View, Image, StyleSheet, Pressable } from 'react-native';
import DraggableElement from './DraggableElement';
import TextElement from './TextElement'; // fourni par le Membre 7
import { TextElementData } from '../../utils/textStyles';
import { EditorElement } from '../../types/editor.types';
import { UseEditorReturn } from '../../hooks/useEditor';

interface CanvasEditorProps {
  editor: UseEditorReturn;
}

/**
 * `forwardRef` est nécessaire car le Membre 8 a besoin d'une ref pointant
 * sur la vue racine du canvas pour appeler `react-native-view-shot`
 * (capture(ref)) lors de l'export final.
 */
const CanvasEditor = forwardRef<View, CanvasEditorProps>(({ editor }, ref) => {
  const {
    document,
    selectedId,
    setSelectedId,
    updateElementLive,
    commitElementChange,
    removeElement,
  } = editor;

  return (
    <View
      ref={ref}
      style={[styles.canvas, { width: document.canvasWidth, height: document.canvasHeight }]}
      collapsable={false} // requis par react-native-view-shot pour capturer correctement
    >
      {/* Tap sur le fond = désélectionner l'élément courant */}
      <Pressable style={StyleSheet.absoluteFill} onPress={() => setSelectedId(null)}>
        {document.backgroundUri ? (
          <Image
            source={{ uri: document.backgroundUri }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, styles.emptyBackground]} />
        )}
      </Pressable>

      {/* Éléments triés par zIndex pour respecter l'ordre d'empilement */}
      {[...document.elements]
        .sort((a, b) => a.zIndex - b.zIndex)
        .map((element) => {
          // Cas spécial : le texte gère ses propres gestes (Membre 7)
          if (element.type === 'text') {
            return (
              <TextElement
                key={element.id}
                element={element.data as TextElementData}
                isSelected={element.id === selectedId}
                canvasWidth={document.canvasWidth}
                canvasHeight={document.canvasHeight}
                onSelect={setSelectedId}
                onUpdate={(id, changes) =>
                  commitElementChange(id, { data: { ...(element.data as object), ...changes } })
                }
                onDelete={removeElement}
              />
            );
          }

          // Stickers / images : gérés via DraggableElement (Membre 3)
          return (
            <DraggableElement
              key={element.id}
              element={element}
              isSelected={element.id === selectedId}
              onSelect={setSelectedId}
              onLiveChange={updateElementLive}
              onCommit={commitElementChange}
            >
              {renderElementContent(element)}
            </DraggableElement>
          );
        })}
    </View>
  );
});

/**
 * Routeur d'affichage pour les éléments gérés par DraggableElement
 * (sticker / image). Le texte est traité à part, voir ci-dessus.
 */
function renderElementContent(element: EditorElement): React.ReactNode {
  switch (element.type) {
    case 'sticker':
    case 'image':
      return (
        <Image
          source={{ uri: (element.data as { uri: string }).uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="contain"
        />
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({
  canvas: {
    backgroundColor: '#000',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  emptyBackground: {
    backgroundColor: '#1A1A1A',
  },
});

export default CanvasEditor;
