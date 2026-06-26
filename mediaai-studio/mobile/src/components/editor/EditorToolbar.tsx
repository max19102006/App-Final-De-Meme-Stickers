// components/editor/EditorToolbar.tsx
// Membre 3 — Éditeur Visuel Mobile
//
// Barre d'outils flottante : annuler / refaire / supprimer l'élément
// sélectionné / ajouter un sticker. Les autres barres (filtres, texte,
// commande vocale) sont des panneaux séparés gérés par leurs membres
// respectifs et s'affichent au-dessus ou à côté de celle-ci.

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { UseEditorReturn } from '../../hooks/useEditor';

interface EditorToolbarProps {
  editor: UseEditorReturn;
  onAddSticker: () => void;
}

export default function EditorToolbar({ editor, onAddSticker }: EditorToolbarProps) {
  const { canUndo, canRedo, undo, redo, selectedId, removeElement } = editor;

  return (
    <View style={styles.bar}>
      <ToolbarButton label="↩" hint="Annuler" disabled={!canUndo} onPress={undo} />
      <ToolbarButton label="↪" hint="Refaire" disabled={!canRedo} onPress={redo} />

      <View style={styles.separator} />

      <ToolbarButton label="🖼" hint="Sticker" onPress={onAddSticker} />

      <ToolbarButton
        label="🗑"
        hint="Supprimer"
        disabled={!selectedId}
        onPress={() => selectedId && removeElement(selectedId)}
      />
    </View>
  );
}

function ToolbarButton({
  label,
  hint,
  disabled,
  onPress,
}: {
  label: string;
  hint: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.buttonDisabled]}
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={hint}
    >
      <Text style={[styles.buttonLabel, disabled && styles.buttonLabelDisabled]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20,20,20,0.92)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 6,
  },
  separator: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginHorizontal: 4,
  },
  button: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  buttonDisabled: {
    opacity: 0.35,
  },
  buttonLabel: {
    fontSize: 18,
    color: '#fff',
  },
  buttonLabelDisabled: {
    color: '#888',
  },
});
