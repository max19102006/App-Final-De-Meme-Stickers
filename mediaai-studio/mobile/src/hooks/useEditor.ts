// hooks/useEditor.ts
// Membre 3 — Éditeur Visuel Mobile
//
// Hook central qui gère l'état complet du document d'édition :
// liste des éléments, sélection courante, et l'historique undo/redo.
//
// Stratégie undo/redo retenue : "snapshot complet" plutôt que diff.
// Le document reste de taille raisonnable (quelques éléments max sur un
// mème/sticker), donc dupliquer l'état entier à chaque action est largement
// assez performant ici et beaucoup plus simple/sûr qu'un système de patches.

import { useState, useCallback, useMemo } from 'react';
import {
  EditorDocument,
  EditorElement,
  createEmptyDocument,
} from '../types/editor.types';

const MAX_HISTORY = 30; // au-delà, on ne garde pas plus d'annulations possibles

interface UseEditorOptions {
  canvasWidth: number;
  canvasHeight: number;
}

export function useEditor({ canvasWidth, canvasHeight }: UseEditorOptions) {
  const [past, setPast] = useState<EditorDocument[]>([]);
  const [present, setPresent] = useState<EditorDocument>(
    createEmptyDocument(canvasWidth, canvasHeight)
  );
  const [future, setFuture] = useState<EditorDocument[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  /**
   * Applique une mutation au document courant ET enregistre l'état
   * précédent dans l'historique. À utiliser pour toute modification
   * "définitive" (relâcher un drag, valider un texte, supprimer…).
   * Ne pas l'appeler à chaque frame d'un geste en cours — voir
   * `updateElementLive` pour ce cas.
   */
  const commit = useCallback(
    (updater: (doc: EditorDocument) => EditorDocument) => {
      setPast((prevPast) => {
        const next = [...prevPast, present];
        return next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next;
      });
      setPresent((prev) => updater(prev));
      setFuture([]); // toute nouvelle action invalide la pile "redo"
    },
    [present]
  );

  /**
   * Met à jour un élément SANS toucher à l'historique — utilisé pendant
   * un geste continu (drag/resize/rotate en cours). On appelle `commit`
   * uniquement au relâchement du geste pour ne pas polluer l'undo/redo
   * avec des centaines d'états intermédiaires.
   */
  const updateElementLive = useCallback(
    (id: string, patch: Partial<EditorElement>) => {
      setPresent((prev) => ({
        ...prev,
        elements: prev.elements.map((el) => (el.id === id ? { ...el, ...patch } : el)),
      }));
    },
    []
  );

  /** Verrouille définitivement la position/transformation courante dans l'historique. */
  const commitElementChange = useCallback(
    (id: string, patch: Partial<EditorElement>) => {
      commit((doc) => ({
        ...doc,
        elements: doc.elements.map((el) => (el.id === id ? { ...el, ...patch } : el)),
      }));
    },
    [commit]
  );

  /** Ajoute un nouvel élément (sticker, image…) au-dessus de tous les autres. */
  const addElement = useCallback(
    (element: Omit<EditorElement, 'zIndex'>) => {
      commit((doc) => {
        const maxZ = doc.elements.reduce((max, el) => Math.max(max, el.zIndex), 0);
        return {
          ...doc,
          elements: [...doc.elements, { ...element, zIndex: maxZ + 1 }],
        };
      });
      setSelectedId(element.id);
    },
    [commit]
  );

  /** Supprime l'élément sélectionné (ou un élément précis). */
  const removeElement = useCallback(
    (id: string) => {
      commit((doc) => ({ ...doc, elements: doc.elements.filter((el) => el.id !== id) }));
      setSelectedId((current) => (current === id ? null : current));
    },
    [commit]
  );

  /** Définit/remplace le média de fond (image ou GIF importé). */
  const setBackground = useCallback(
    (uri: string, type: 'image' | 'gif') => {
      commit((doc) => ({ ...doc, backgroundUri: uri, backgroundType: type }));
    },
    [commit]
  );

  const undo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [present, ...f]);
    setPresent(previous);
    setSelectedId(null);
  }, [past, present]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, present]);
    setPresent(next);
    setSelectedId(null);
  }, [future, present]);

  const selectedElement = useMemo(
    () => present.elements.find((el) => el.id === selectedId) ?? null,
    [present.elements, selectedId]
  );

  return {
    document: present,
    selectedId,
    selectedElement,
    canUndo,
    canRedo,
    setSelectedId,
    addElement,
    removeElement,
    setBackground,
    updateElementLive,
    commitElementChange,
    undo,
    redo,
  };
}

export type UseEditorReturn = ReturnType<typeof useEditor>;
