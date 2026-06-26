// types/editor.types.ts
// Membre 3 — Éditeur Visuel Mobile
//
// Types partagés par tout le canvas d'édition. Les autres membres
// (5 — filtres, 7 — texte) viennent enrichir EditorElement via leurs
// propres champs, mais la forme de base est définie ici pour que le
// CanvasEditor puisse manipuler n'importe quel élément de façon générique.

/**
 * Type d'élément posable sur le canvas.
 * 'text'  est géré par le Membre 7 (voir TextElementData dans textStyles.ts)
 * 'sticker' / 'image' sont gérés ici par le Membre 3 (logo, autocollant…)
 */
export type EditorElementType = 'text' | 'sticker' | 'image';

/**
 * Forme commune à TOUT élément manipulable sur le canvas, quel que soit
 * son type. Le contenu spécifique (texte, source image…) est stocké
 * dans `data`, typé en `unknown` ici puis affiné côté composant.
 */
export interface EditorElement<TData = unknown> {
  id: string;
  type: EditorElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number; // en degrés
  scale: number;
  zIndex: number;
  data: TData;
}

/**
 * Représente le document en cours d'édition : le média de fond
 * (image ou GIF importé) + tous les éléments posés dessus.
 */
export interface EditorDocument {
  backgroundUri: string | null;
  backgroundType: 'image' | 'gif' | null;
  canvasWidth: number;
  canvasHeight: number;
  elements: EditorElement[];
}

/**
 * Une entrée de l'historique undo/redo : un instantané complet
 * du document à un instant donné.
 */
export interface EditorHistoryEntry {
  document: EditorDocument;
  timestamp: number;
}

/** Crée un document vide pour démarrer une nouvelle session d'édition. */
export function createEmptyDocument(canvasWidth: number, canvasHeight: number): EditorDocument {
  return {
    backgroundUri: null,
    backgroundType: null,
    canvasWidth,
    canvasHeight,
    elements: [],
  };
}
