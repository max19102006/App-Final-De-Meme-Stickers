// components/editor/DraggableElement.tsx
// Membre 3 — Éditeur Visuel Mobile
//
// Enveloppe générique qui rend N'IMPORTE QUEL élément (texte du Membre 7,
// sticker/image) déplaçable, redimensionnable et rotatable par gestes
// tactiles. Le contenu réel (ex: <TextElement>) est passé en `children` —
// ce composant ne connaît pas le contenu, seulement sa géométrie.
//
// Gestes supportés :
//   - Pan (un doigt)         → déplacement
//   - Pinch (deux doigts)    → redimensionnement (scale)
//   - Rotation (deux doigts) → rotation
//   - Tap                    → sélection de l'élément

import React from 'react';
import { StyleSheet } from 'react-native';
import {
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { EditorElement } from '../../types/editor.types';

interface DraggableElementProps {
  element: EditorElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
  /** Appelé en continu pendant le geste — ne touche pas à l'historique. */
  onLiveChange: (id: string, patch: Partial<EditorElement>) => void;
  /** Appelé une seule fois au relâchement du geste — enregistre dans l'historique. */
  onCommit: (id: string, patch: Partial<EditorElement>) => void;
  children: React.ReactNode;
}

export default function DraggableElement({
  element,
  isSelected,
  onSelect,
  onLiveChange,
  onCommit,
  children,
}: DraggableElementProps) {
  // Valeurs animées synchronisées avec l'état de l'élément. On les
  // resynchronise quand l'élément change depuis l'extérieur (ex: undo).
  const translateX = useSharedValue(element.x);
  const translateY = useSharedValue(element.y);
  const scale = useSharedValue(element.scale);
  const rotation = useSharedValue(element.rotation);

  // Valeurs de départ mémorisées au début de chaque geste, pour calculer
  // un delta plutôt qu'une valeur absolue (évite les sauts).
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const startScale = useSharedValue(1);
  const startRotation = useSharedValue(0);

  // Resynchronisation si l'élément a été modifié ailleurs (undo/redo,
  // panel de filtres qui change la taille, etc.)
  React.useEffect(() => {
    translateX.value = element.x;
    translateY.value = element.y;
    scale.value = element.scale;
    rotation.value = element.rotation;
  }, [element.x, element.y, element.scale, element.rotation]);

  const notifyLive = (patch: Partial<EditorElement>) => {
    onLiveChange(element.id, patch);
  };

  const notifyCommit = (patch: Partial<EditorElement>) => {
    onCommit(element.id, patch);
  };

  // ── Geste de tap : sélectionner l'élément ───────────────────────────────
  const tapGesture = Gesture.Tap().onStart(() => {
    runOnJS(onSelect)(element.id);
  });

  // ── Geste de déplacement (pan) ──────────────────────────────────────────
  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
      runOnJS(onSelect)(element.id);
    })
    .onUpdate((evt) => {
      translateX.value = startX.value + evt.translationX;
      translateY.value = startY.value + evt.translationY;
      runOnJS(notifyLive)({ x: translateX.value, y: translateY.value });
    })
    .onEnd(() => {
      runOnJS(notifyCommit)({ x: translateX.value, y: translateY.value });
    });

  // ── Geste de pincement (resize) ─────────────────────────────────────────
  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      startScale.value = scale.value;
    })
    .onUpdate((evt) => {
      // On borne le scale pour éviter qu'un élément disparaisse ou explose
      const next = startScale.value * evt.scale;
      scale.value = Math.min(Math.max(next, 0.2), 5);
      runOnJS(notifyLive)({ scale: scale.value });
    })
    .onEnd(() => {
      runOnJS(notifyCommit)({ scale: scale.value });
    });

  // ── Geste de rotation ────────────────────────────────────────────────────
  const rotationGesture = Gesture.Rotation()
    .onStart(() => {
      startRotation.value = rotation.value;
    })
    .onUpdate((evt) => {
      // evt.rotation est en radians, le modèle de données stocke des degrés
      rotation.value = startRotation.value + (evt.rotation * 180) / Math.PI;
      runOnJS(notifyLive)({ rotation: rotation.value });
    })
    .onEnd(() => {
      runOnJS(notifyCommit)({ rotation: rotation.value });
    });

  // Pinch et rotation doivent pouvoir se déclencher simultanément,
  // le tout combiné avec le pan via Simultaneous.
  const composedGesture = Gesture.Simultaneous(
    panGesture,
    Gesture.Simultaneous(pinchGesture, rotationGesture),
    tapGesture
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
      { rotateZ: `${rotation.value}deg` },
    ],
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View
        style={[
          styles.wrapper,
          {
            width: element.width,
            height: element.height,
            zIndex: element.zIndex,
          },
          animatedStyle,
          isSelected && styles.selected,
        ]}
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
  },
  selected: {
    borderWidth: 1.5,
    borderColor: '#4F8EF7',
    borderStyle: 'dashed',
  },
});
