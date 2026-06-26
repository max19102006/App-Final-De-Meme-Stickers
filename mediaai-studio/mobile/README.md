# MediaAI Studio — Application Mobile

Application React Native (Expo non utilisé — CLI pur, pour la gestion des
modules natifs requis par les Share Intents et la reconnaissance vocale)
permettant de créer des stickers et mèmes assistés par IA.

## Installation

```bash
cd mobile
npm install
cp .env.example .env
```

Renseigner dans `.env` l'adresse IP locale de la machine qui fait tourner
le backend (voir `backend/README.md`) :

```
API_BASE_URL=http://<IP_LOCALE_DE_VOTRE_PC>:3000
```

### iOS uniquement

```bash
cd ios && pod install && cd ..
```

## Lancer l'application

Démarrer d'abord le backend (voir `backend/README.md`), puis :

```bash
npx react-native start          # Terminal 1 — bundler Metro
npx react-native run-android    # Terminal 2 — build + lancement Android
# ou
npx react-native run-ios
```

## Structure du projet

```
mobile/
├── App.tsx                          Point d'entrée
└── src/
    ├── screens/
    │   ├── EditorScreen.tsx          Membre 3 — écran principal de l'éditeur
    │   ├── HomeScreen.tsx            Membre 8 (squelette)
    │   ├── GalleryScreen.tsx         Membre 8 (squelette)
    │   └── ExportScreen.tsx          Membre 8 (squelette)
    ├── components/
    │   ├── editor/
    │   │   ├── CanvasEditor.tsx      Membre 3 — assemblage du canvas
    │   │   ├── DraggableElement.tsx  Membre 3 — gestes (stickers/images)
    │   │   ├── EditorToolbar.tsx     Membre 3 — undo/redo/suppr/sticker
    │   │   └── TextElement.tsx       Membre 7 — bloc de texte draggable
    │   ├── panels/
    │   │   ├── TextPanel.tsx         Membre 7 — réglages typographie
    │   │   └── FiltersPanel.tsx      Membre 5 (squelette)
    │   ├── controls/
    │   │   ├── VoiceCommandBar.tsx   Membre 6 (squelette)
    │   │   └── TextCommandBar.tsx    Membre 6 (squelette)
    │   └── import-export/
    │       ├── MediaPicker.tsx       Membre 8 (squelette)
    │       └── ExportModal.tsx       Membre 8 (squelette)
    ├── hooks/
    │   ├── useEditor.ts               Membre 3 — état + undo/redo
    │   ├── useVoiceRecognition.ts     Membre 6 (squelette)
    │   └── useCommand.ts              Membre 6 (squelette)
    ├── navigation/
    │   ├── AppNavigator.tsx           Membre 8 (squelette)
    │   └── TabNavigator.tsx           Membre 8 (squelette)
    ├── services/
    │   └── apiClient.ts                Client HTTP partagé (Membres 1 & 2 câblés)
    ├── types/
    │   └── editor.types.ts             Types partagés du document d'édition
    └── utils/
        ├── textStyles.ts                Membre 7 — types et helpers texte
        └── filters.ts                   Membre 5 (squelette)
```

## Répartition du travail mobile

| Membre | Responsabilité | Statut dans ce dépôt |
|---|---|---|
| 3 | Éditeur Visuel (canvas, drag/resize/rotate, undo/redo) | ✅ Implémenté |
| 5 | Filtres & effets visuels | ⚠️ Squelette à compléter |
| 6 | Commandes vocales & barre de prompt | ⚠️ Squelette à compléter |
| 7 | Édition de texte & typographie | ✅ Déjà fourni par le Membre 7 |
| 8 | Navigation, import & export | ⚠️ Squelette à compléter |

## Comment fonctionne l'éditeur (Membre 3)

Le hook `useEditor` est la source de vérité unique pour tout le document en
cours d'édition (fond + liste d'éléments). Il expose un système d'undo/redo
par **snapshots complets** (pas de diff) — suffisant car le document reste
de taille modeste (quelques éléments par mème/sticker).

Deux familles de gestes coexistent volontairement sur le canvas :

- **Stickers / images** → gérés par `DraggableElement`
  (`react-native-gesture-handler` + `react-native-reanimated`), avec
  `onLiveChange` pendant le geste et `onCommit` au relâchement (pour ne
  pas polluer l'historique undo/redo avec des centaines d'étapes
  intermédiaires).
- **Texte** → géré directement par `TextElement` (Membre 7) via
  `PanResponder`, intentionnellement laissé autonome pour éviter un
  conflit entre deux systèmes de gestes sur la même vue. `CanvasEditor`
  fait simplement le pont vers l'historique commun via `onUpdate`.

## Points d'intégration pour les autres membres

- **Membre 5** : brancher `<FiltersPanel />` dans `EditorScreen.tsx`
  (zone commentée `BRANCHEMENT Membre 5`), appeler
  `editor.setBackground(resultUri, 'image')` une fois le filtre validé.
- **Membre 6** : brancher `<VoiceCommandBar />` / `<TextCommandBar />`
  dans `EditorScreen.tsx`, utiliser `requestSemanticEdit` déjà exposé
  dans `services/apiClient.ts`.
- **Membre 8** : la `ref` du `CanvasEditor` (créée dans `EditorScreen.tsx`)
  doit être transmise à votre logique de capture (`react-native-view-shot`)
  pour l'export final.

Voir [`docs/api.md`](../docs/api.md) à la racine du dépôt pour le détail
des endpoints backend déjà disponibles.
