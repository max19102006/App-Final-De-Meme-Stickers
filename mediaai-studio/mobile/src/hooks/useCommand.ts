// hooks/useCommand.ts
// Membre 6 — Commandes Vocales & Barre de Prompt
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 6.
//
// Hook qui centralise l'envoi d'une commande (vocale transcrite ou texte
// tapé) vers l'API d'édition sémantique du Membre 1. Gère l'état de
// chargement et les erreurs pour que VoiceCommandBar / TextCommandBar
// puissent rester de simples composants d'affichage.
//
// Suggestion d'implémentation :
//
// import { useState, useCallback } from 'react';
// import { requestSemanticEdit } from '../services/apiClient';
//
// export function useCommand(currentImageUri: string | null) {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//
//   const sendCommand = useCallback(async (instruction: string) => {
//     if (!currentImageUri) {
//       setError('Aucune image chargée à modifier.');
//       return null;
//     }
//     setIsProcessing(true);
//     setError(null);
//     try {
//       const { resultUrl } = await requestSemanticEdit({ uri: currentImageUri }, instruction);
//       return resultUrl;
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Erreur inconnue.');
//       return null;
//     } finally {
//       setIsProcessing(false);
//     }
//   }, [currentImageUri]);
//
//   return { sendCommand, isProcessing, error };
// }

export function useCommand(currentImageUri: string | null) {
  // TODO Membre 6 : implémenter avec requestSemanticEdit (services/apiClient.ts)
  return {
    sendCommand: async (_instruction: string) => null,
    isProcessing: false,
    error: null as string | null,
  };
}
