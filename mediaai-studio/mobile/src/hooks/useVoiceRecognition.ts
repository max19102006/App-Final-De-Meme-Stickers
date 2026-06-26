// hooks/useVoiceRecognition.ts
// Membre 6 — Commandes Vocales & Barre de Prompt
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 6.
//
// Suggestion d'implémentation avec @react-native-voice/voice :
//
//   npm install @react-native-voice/voice
//
// import Voice from '@react-native-voice/voice';
// import { useState, useEffect, useCallback } from 'react';
//
// export function useVoiceRecognition() {
//   const [isListening, setIsListening] = useState(false);
//   const [transcript, setTranscript] = useState('');
//
//   useEffect(() => {
//     Voice.onSpeechStart = () => setIsListening(true);
//     Voice.onSpeechEnd = () => setIsListening(false);
//     Voice.onSpeechResults = (e) => setTranscript(e.value?.[0] ?? '');
//
//     return () => {
//       Voice.destroy().then(Voice.removeAllListeners);
//     };
//   }, []);
//
//   const startListening = useCallback(() => Voice.start('fr-FR'), []);
//   const stopListening = useCallback(() => Voice.stop(), []);
//
//   return { isListening, transcript, startListening, stopListening };
// }

export function useVoiceRecognition() {
  // TODO Membre 6 : implémenter avec @react-native-voice/voice (voir suggestion ci-dessus)
  return {
    isListening: false,
    transcript: '',
    startListening: () => {},
    stopListening: () => {},
  };
}
