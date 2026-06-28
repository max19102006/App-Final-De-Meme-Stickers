import { useState, useEffect, useCallback } from 'react';
import Voice from '@react-native-voice/voice';

export function useVoiceRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    // Événements de l'API de reconnaissance vocale
    Voice.onSpeechStart = () => setIsListening(true);
    Voice.onSpeechEnd = () => setIsListening(false);
    Voice.onSpeechResults = (e) => setTranscript(e.value?.[0] ?? '');

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  // Utilisation de useCallback comme suggéré par le squelette
  const startListening = useCallback(async () => {
    try {
      setTranscript('');
      await Voice.start('fr-FR');
    } catch (e) {
      console.error("Erreur startListening:", e);
    }
  }, []);

  const stopListening = useCallback(async () => {
    try {
      await Voice.stop();
    } catch (e) {
      console.error("Erreur stopListening:", e);
    }
  }, []);

  return {
    isListening,
    transcript,
    startListening,
    stopListening,
  };
}