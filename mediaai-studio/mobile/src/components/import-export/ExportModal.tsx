// components/import-export/ExportModal.tsx
// Membre 8 — Navigation, Import & Export
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 8.
//
// Modale affichée après la capture du canvas (voir ExportScreen.tsx) :
// propose "Enregistrer dans la galerie" et "Partager", avec aperçu du
// résultat final.

import React from 'react';
import { Modal, View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

interface ExportModalProps {
  visible: boolean;
  resultUri: string | null;
  onClose: () => void;
  onSave: () => void;
  onShare: () => void;
}

export default function ExportModal({ visible, resultUri, onClose, onSave, onShare }: ExportModalProps) {
  // TODO Membre 8 : peaufiner le design et brancher les vraies actions
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          {resultUri && <Image source={{ uri: resultUri }} style={styles.preview} resizeMode="contain" />}

          <TouchableOpacity style={styles.actionButton} onPress={onSave}>
            <Text style={styles.actionText}>Enregistrer dans la galerie</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={onShare}>
            <Text style={styles.actionText}>Partager</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  card: { backgroundColor: '#1A1A1A', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, gap: 12 },
  preview: { width: '100%', height: 240, borderRadius: 12, backgroundColor: '#000' },
  actionButton: { backgroundColor: '#4F8EF7', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  actionText: { color: '#fff', fontWeight: '600' },
  closeText: { color: '#888', textAlign: 'center', marginTop: 4 },
});
