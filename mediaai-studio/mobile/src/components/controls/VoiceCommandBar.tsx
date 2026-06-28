import React, { useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useVoiceRecognition } from '../../hooks/useVoiceRecognition';
import { useCommand } from '../../hooks/useCommand';

interface VoiceCommandBarProps {
  currentImageUri: string | null;
  onUpdateImage: (newUri: string) => void;
}

export function VoiceCommandBar({ currentImageUri, onUpdateImage }: VoiceCommandBarProps) {
  const { isListening, transcript, startListening, stopListening } = useVoiceRecognition();
  const { sendCommand, isProcessing, error } = useCommand(currentImageUri);

  // Dès qu'une phrase complète est capturée et que l'écoute s'arrête, on envoie la commande
  useEffect(() => {
    if (transcript.trim() && !isListening) {
      const triggerCommand = async () => {
        const newImageResult = await sendCommand(transcript);
        if (newImageResult) {
          onUpdateImage(newImageResult);
        }
      };
      triggerCommand();
    }
  }, [transcript, isListening]);

  return (
    <View style={styles.container}>
      {error && <Text style={styles.errorText}>{error}</Text>}
      
      <View style={styles.row}>
        {/* État de la transcription en temps réel */}
        <Text style={styles.transcriptText}>
          {isListening ? (transcript || 'Écoute en cours...') : (transcript || 'Maintenez le micro pour parler')}
        </Text>

        {/* Bouton Micro : Action au maintien (PressIn / PressOut) */}
        <TouchableOpacity 
          style={[styles.micButton, isListening && styles.micButtonActive]} 
          onPressIn={startListening}
          onPressOut={stopListening}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>{isListening ? '🛑' : '🎤'}</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    marginVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  transcriptText: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    fontStyle: 'italic',
    marginRight: 10,
  },
  micButton: {
    width: 50,
    height: 50,
    backgroundColor: '#007AFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  micButtonActive: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    fontSize: 22,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
});