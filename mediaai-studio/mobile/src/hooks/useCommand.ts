import { useState, useCallback } from 'react';
import { requestSemanticEdit } from '../services/apiClient';

export function useCommand(currentImageUri: string | null) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendCommand = useCallback(async (instruction: string) => {
    if (!currentImageUri) {
      setError('Aucune image chargée à modifier.');
      return null;
    }

    setIsProcessing(true);
    setError(null);

    try {
      // Envoi de l'image et de l'instruction (texte ou vocale) à l'API du Membre 1
      const { resultUrl } = await requestSemanticEdit({ uri: currentImageUri}, instruction );
      return resultUrl;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue.';
      setError(errorMessage);
      return null;
    } finally {
      setIsProcessing(false);
    }
  }, [currentImageUri]);

  return {
    sendCommand,
    isProcessing,
    error,
  };
}