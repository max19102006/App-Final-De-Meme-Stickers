// TextElement.tsx
// Bloc de texte draggable + rotatif sur le canvas de l'éditeur
// Membre 7 — Édition de Texte & Typographie

import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  PanResponderGestureState,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';
import {
  TextElementData,
  toRNTextStyle,
  toContainerStyle,
} from '../../utils/textStyles';

interface TextElementProps {
  element: TextElementData;
  isSelected: boolean;
  canvasWidth: number;
  canvasHeight: number;
  onSelect: (id: string) => void;
  onUpdate: (id: string, changes: Partial<TextElementData>) => void;
  onDelete: (id: string) => void;
}

const HANDLE_SIZE = 22;
const MIN_WIDTH = 60;

const TextElement: React.FC<TextElementProps> = ({
  element,
  isSelected,
  canvasWidth,
  canvasHeight,
  onSelect,
  onUpdate,
  onDelete,
}) => {
  const lastPosition = useRef({ x: element.x, y: element.y });
  const lastWidth = useRef(element.width);
  const [isEditing, setIsEditing] = useState(false);

  // ── Drag : déplace le bloc librement sur le canvas ──────────────────────────
  const dragResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        lastPosition.current = { x: element.x, y: element.y };
        onSelect(element.id);
      },

      onPanResponderMove: (
        _: GestureResponderEvent,
        gesture: PanResponderGestureState,
      ) => {
        const newX = Math.max(
          0,
          Math.min(
            canvasWidth - element.width,
            lastPosition.current.x + gesture.dx,
          ),
        );
        const newY = Math.max(
          0,
          Math.min(canvasHeight - 50, lastPosition.current.y + gesture.dy),
        );
        onUpdate(element.id, { x: newX, y: newY });
      },

      onPanResponderRelease: () => {
        lastPosition.current = { x: element.x, y: element.y };
      },
    }),
  ).current;

  // ── Resize handle (coin inférieur droit) ─────────────────────────────────────
  const resizeResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        lastWidth.current = element.width;
      },
      onPanResponderMove: (
        _: GestureResponderEvent,
        gesture: PanResponderGestureState,
      ) => {
        const newW = Math.max(MIN_WIDTH, lastWidth.current + gesture.dx);
        onUpdate(element.id, { width: newW });
      },
    }),
  ).current;

  const handleTap = useCallback(() => {
    onSelect(element.id);
  }, [element.id, onSelect]);

  const displayText = element.style.uppercase
    ? element.text.toUpperCase()
    : element.text;

  const rnTextStyle = toRNTextStyle(element.style);
  const containerStyle = toContainerStyle(element.style);

  return (
    <View
      style={[
        styles.root,
        {
          left: element.x,
          top: element.y,
          width: element.width,
          zIndex: element.zIndex,
          transform: [{ rotate: `${element.rotation}deg` }],
        },
      ]}
    >
      {/* Zone de drag principale */}
      <View {...dragResponder.panHandlers}>
        <TouchableOpacity activeOpacity={0.9} onPress={handleTap}>
          <View
            style={[
              styles.textContainer,
              containerStyle,
              isSelected && styles.selectedBorder,
            ]}
          >
            <Text style={[rnTextStyle, styles.textBase]} numberOfLines={0}>
              {displayText}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Contrôles visibles seulement si sélectionné */}
      {isSelected && (
        <>
          {/* Bouton supprimer (coin haut-droit) */}
          <TouchableOpacity
            style={styles.deleteHandle}
            onPress={() => onDelete(element.id)}
            hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
          >
            <Text style={styles.deleteIcon}>✕</Text>
          </TouchableOpacity>

          {/* Handle de redimensionnement (coin bas-droit) */}
          <View
            style={styles.resizeHandle}
            {...resizeResponder.panHandlers}
          >
            <Text style={styles.resizeIcon}>⤡</Text>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
  },
  textContainer: {
    minWidth: MIN_WIDTH,
  },
  textBase: {
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  selectedBorder: {
    borderWidth: 1.5,
    borderColor: '#00BFFF',
    borderStyle: 'dashed',
    borderRadius: 4,
  },
  deleteHandle: {
    position: 'absolute',
    top: -HANDLE_SIZE / 2,
    right: -HANDLE_SIZE / 2,
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    borderRadius: HANDLE_SIZE / 2,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  deleteIcon: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  resizeHandle: {
    position: 'absolute',
    bottom: -HANDLE_SIZE / 2,
    right: -HANDLE_SIZE / 2,
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    borderRadius: 4,
    backgroundColor: '#00BFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  resizeIcon: {
    color: '#FFF',
    fontSize: 13,
  },
});

export default TextElement;
