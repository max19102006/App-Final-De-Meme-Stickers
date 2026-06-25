# App-Final-De-Meme-Stickers
# BATTEZ VOUS A FINIR CA AU PLUS TARD DEMAIN!!!!!!

# 🎬 MediaAI Studio — Application Mobile d'Édition Multimédia IA

> Projet d'examen — Cours de Développement Mobile  
> Application de création de stickers et mèmes pilotée par l'IA  
> Équipe : 8 membres | Stack : **React Native CLI · Node.js/Express · IA Multimodale**

---

## 📋 Table des matières

- [Vision du projet](#vision-du-projet)
- [Architecture technique](#architecture-technique)
- [Répartition des tâches](#répartition-des-tâches)
- [Installation & démarrage](#installation--démarrage)
- [Conventions Git](#conventions-git)
- [Structure du projet](#structure-du-projet)

---

## Vision du projet

MediaAI Studio est une **application mobile** (Android/iOS) d'édition multimédia pilotée par l'IA. Elle permet de :

- Créer et personnaliser des **stickers** avec remplacement de visages (deepfake)
- Créer des **mèmes** à partir de GIFs via des **commandes vocales ou textuelles**
- Appliquer des **filtres, effets visuels et textes** sur des images/GIFs
- Modifier des éléments précis d'une image via une **instruction sémantique IA** (ex : "ajoute des lunettes otaku")
- Générer ou modifier de la **voix** sur du contenu audio

---

## Architecture technique

```
┌──────────────────────────────────────────────────────────┐
│            APPLICATION MOBILE (React Native CLI)         │
│     Écrans · Composants · Navigation · Caméra · Micro    │
└──────────────────────────┬───────────────────────────────┘
                           │ REST API (HTTP/JSON)
┌──────────────────────────▼───────────────────────────────┐
│               BACKEND (Node.js + Express)                │
│          Orchestrateur · Upload · Routes · Auth          │
└──────┬───────────────────┬──────────────┬────────────────┘
       │                   │              │
┌──────▼──────┐   ┌────────▼──────┐  ┌───▼────────────────┐
│  IA Image   │   │   IA Voix     │  │  Stockage Médias   │
│ (Deepfake / │   │  (TTS / STT)  │  │    (Cloudinary)    │
│ Sémantique) │   │               │  │                    │
└─────────────┘   └───────────────┘  └────────────────────┘
```

> **Le frontend est une app React Native CLI.** Il n'y a pas de navigateur — tout tourne sur le téléphone Android/iOS. Le backend Node.js reste sur un serveur (local ou déployé).

---

## Répartition des tâches

> Tâches classées **du plus difficile au moins difficile**.  
> Chaque membre gère sa branche Git, ses tests et sa documentation.

---

### 🥇 Membre 1 — Intégration IA : Deepfake & Édition Sémantique


**Responsabilités :**
- Intégrer un modèle IA multimodal pour le **remplacement de visage** (deepfake) dans un sticker
- Implémenter l'**édition sémantique** : modifier un élément précis via une instruction textuelle (ex : "ajoute des lunettes otaku")
- Exposer ces fonctionnalités via des routes API REST consommées par l'app mobile

**Fichiers / dossiers concernés :**
```
backend/
  services/
    deepfakeService.js
    semanticEditService.js
  routes/
    ai.routes.js
```

**Livrables attendus :**
- [ ] Route `POST /api/ai/deepfake` — image source + visage cible → image modifiée
- [ ] Route `POST /api/ai/semantic-edit` — image + instruction texte → image modifiée
- [ ] Retourner les images en base64 ou URL Cloudinary utilisable dans React Native
- [ ] Documentation des routes dans `docs/api.md`

---

### 🥈 Membre 2 — Intégration IA : Génération & Modification de Voix


**Responsabilités :**
- Intégrer un service de **Text-to-Speech (TTS)** pour générer une voix depuis un texte
- Intégrer un service de **Speech-to-Text (STT)** pour transcrire l'audio capturé par le micro du téléphone
- Intégrer un service de **modification de voix** sur un fichier audio existant

**Fichiers / dossiers concernés :**
```
backend/
  services/
    ttsService.js
    sttService.js
    voiceModService.js
  routes/
    voice.routes.js
```

**Livrables attendus :**
- [ ] Route `POST /api/voice/tts` — texte → fichier audio (mp3/wav)
- [ ] Route `POST /api/voice/stt` — fichier audio → texte transcrit
- [ ] Route `POST /api/voice/modify` — audio existant → audio avec voix modifiée
- [ ] Documentation des routes dans `docs/api.md`

---

### 🥉 Membre 3 — Éditeur Visuel Mobile (Canvas de manipulation)


**Responsabilités :**
- Construire l'**écran d'édition principal** de l'app mobile
- Permettre la manipulation d'éléments sur l'image : **drag, resize, rotate** via les gestes tactiles
- Utiliser `react-native-canvas` ou `react-native-skia` pour le rendu du canvas
- Gérer le **undo/redo** des modifications

**Fichiers / dossiers concernés :**
```
mobile/
  src/
    screens/
      EditorScreen.tsx
    components/
      editor/
        CanvasEditor.tsx
        DraggableElement.tsx
        EditorToolbar.tsx
    hooks/
      useEditor.ts
```

**Livrables attendus :**
- [ ] Écran d'édition avec image/GIF affiché et manipulable
- [ ] Ajout, déplacement, suppression d'éléments par geste tactile
- [ ] Boutons Annuler / Refaire fonctionnels
- [ ] Export de l'écran en image PNG (`react-native-view-shot`)

---

### 4️⃣ Membre 4 — Backend : Serveur Node.js/Express & Orchestration


**Responsabilités :**
- Mettre en place le **serveur Express** principal avec tous les middlewares
- Créer le système de **routing** central qui connecte tous les services
- Gérer l'**upload de fichiers** depuis le téléphone vers Cloudinary (images, GIFs, audio)
- Configurer **CORS** pour accepter les requêtes de l'app mobile en développement

**Fichiers / dossiers concernés :**
```
backend/
  app.js
  server.js
  middlewares/
    errorHandler.js
    upload.js
  routes/
    index.js
  config/
    cloudinary.js
    env.js
```

**Livrables attendus :**
- [ ] Serveur Express fonctionnel avec toutes les routes montées
- [ ] Upload de fichiers vers Cloudinary depuis React Native (multipart/form-data)
- [ ] Middleware de gestion d'erreurs global avec messages clairs
- [ ] Fichier `.env.example` documentant toutes les variables d'environnement
- [ ] Script `npm run dev` avec nodemon

---

### 5️⃣ Membre 5 — Filtres, Effets Visuels & Traitement d'image


**Responsabilités :**
- Implémenter les **filtres visuels** sur images/GIFs : noir & blanc, sépia, flou, contraste, glitch, etc.
- Côté mobile : utiliser `@react-native-community/image-filter-kit` ou des shaders Skia
- Côté backend : traitement avec `sharp` ou `jimp` pour les cas lourds
- Permettre un **aperçu en temps réel** des filtres sur l'écran mobile

**Fichiers / dossiers concernés :**
```
mobile/
  src/
    components/
      panels/
        FiltersPanel.tsx
    utils/
      filters.ts

backend/
  services/
    imageProcessingService.js
```

**Livrables attendus :**
- [ ] Panel de filtres scrollable avec aperçu miniature en temps réel
- [ ] Minimum 8 filtres différents fonctionnels
- [ ] Support des GIFs animés (filtre appliqué sur chaque frame)
- [ ] Route `POST /api/image/filter` pour les traitements backend lourds

---

### 6️⃣ Membre 6 — Commandes Vocales & Barre de Prompt


**Responsabilités :**
- Intégrer `@react-native-voice/voice` pour capturer la voix en temps réel sur le téléphone
- Envoyer l'audio capturé au service STT du Membre 2 pour transcription
- Construire la **barre de commande** (micro + champ texte alternatif)
- Connecter la commande finale à l'API d'édition sémantique du Membre 1

**Fichiers / dossiers concernés :**
```
mobile/
  src/
    components/
      controls/
        VoiceCommandBar.tsx
        TextCommandBar.tsx
    hooks/
      useVoiceRecognition.ts
      useCommand.ts
```

**Livrables attendus :**
- [ ] Bouton micro qui écoute et affiche la transcription en temps réel
- [ ] Champ texte alternatif pour taper la commande manuellement
- [ ] Animation visuelle pendant l'écoute (onde / pulse)
- [ ] Envoi automatique de la commande à l'API après validation

---

### 7️⃣ Membre 7 — Édition de Texte & Typographie


**Responsabilités :**
- Implémenter l'**ajout de blocs de texte** sur l'image dans l'éditeur
- Panel de personnalisation : police, taille, couleur, gras, italique, ombre, contour
- Permettre le **repositionnement tactile** du texte sur le canvas
- Proposer des **presets de style mème** (texte Impact blanc avec contour noir, etc.)

**Fichiers / dossiers concernés :**
```
mobile/
  src/
    components/
      panels/
        TextPanel.tsx
      editor/
        TextElement.tsx
    utils/
      textStyles.ts
```

**Livrables attendus :**
- [ ] Ajout d'un bloc de texte draggable sur le canvas
- [ ] Panel de personnalisation typographique (font, taille, couleur, alignement)
- [ ] Minimum 5 presets de style prêts à l'emploi
- [ ] Texte bien intégré dans l'image exportée

---

### 8️⃣ Membre 8 — Navigation, Import & Export


**Responsabilités :**
- Mettre en place la **navigation** de l'app avec `React Navigation` (Stack + Tab)
- Construire tous les **écrans de base** : Accueil, Galerie, Éditeur, Export
- Implémenter l'**import de médias** depuis la galerie du téléphone (`react-native-image-picker`)
- Implémenter l'**export final** : sauvegarder le résultat dans la galerie ou le partager

**Fichiers / dossiers concernés :**
```
mobile/
  src/
    navigation/
      AppNavigator.tsx
      TabNavigator.tsx
    screens/
      HomeScreen.tsx
      GalleryScreen.tsx
      ExportScreen.tsx
    components/
      import-export/
        MediaPicker.tsx
        ExportModal.tsx
```

**Livrables attendus :**
- [ ] Navigation fonctionnelle entre tous les écrans
- [ ] Import d'images et GIFs depuis la galerie Android/iOS
- [ ] Export et sauvegarde du résultat dans la galerie du téléphone
- [ ] Écran d'accueil avec les deux workflows : "Créer un Sticker" et "Créer un Mème"

---

## Installation & démarrage

### Prérequis

- Node.js >= 18
- Android Studio + SDK (pour Android) ou Xcode (pour iOS)
- Java 17
- Un device Android ou émulateur
- Compte Cloudinary pour le stockage des médias

### 1. Cloner le repo

```bash
git clone https://github.com/max19102006/App-Final-De-Meme-Stickers.git
cd App-Final-De-Meme-Stickers
```

### 2. Installer les dépendances

```bash
# Backend
cd backend
npm install

# App Mobile
cd ../mobile
npm install

# Android — lier les dépendances natives
cd android && ./gradlew clean && cd ..
```

### 3. Configurer les variables d'environnement

```bash
# Backend
cd backend
cp .env.example .env
# Remplir les clés API dans .env

# Mobile — URL du backend
cp .env.example .env
# Mettre l'IP locale de votre machine pour les tests (ex: http://192.168.x.x:3000)
```

### 4. Lancer le projet

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Metro bundler React Native
cd mobile && npx react-native start

# Terminal 3 — Lancer sur Android
cd mobile && npx react-native run-android
```

---

## Conventions Git

### Branches

```
feature/membre1-deepfake-ia
feature/membre2-voice-ia
feature/membre3-canvas-editor
feature/membre4-backend-core
feature/membre5-filters-effects
feature/membre6-voice-commands
feature/membre7-text-editor
feature/membre8-navigation-import-export
```

### Format des commits

```
feat: description courte de ce qui a été ajouté
fix: correction d'un bug
refactor: réécriture sans changement de comportement
docs: mise à jour de documentation
```

**Exemples :**
```bash
git commit -m "feat: ajout de la route POST /api/ai/deepfake"
git commit -m "feat: intégration react-native-voice pour capture micro"
git commit -m "fix: correction de l'upload multipart depuis Android"
```

### Règles de collaboration

- Toujours créer une PR vers `main` quand ta feature est terminée
- Demander la review d'**au moins 1 autre membre** avant de merger
- **Ne jamais push directement sur `main`**
- En cas de conflit, contacter le Membre 4 (il gère l'architecture globale)

---

## Structure du projet

```
mediaai-studio/
│
├── mobile/                         # Application React Native CLI
│   └── src/
│       ├── screens/                # Membre 8 — Écrans principaux
│       │   ├── HomeScreen.tsx
│       │   ├── EditorScreen.tsx    # Membre 3
│       │   ├── GalleryScreen.tsx
│       │   └── ExportScreen.tsx
│       ├── components/
│       │   ├── editor/             # Membre 3 — Canvas & éléments
│       │   ├── panels/             # Membres 5 & 7 — Filtres & Texte
│       │   ├── controls/           # Membre 6 — Commandes vocales
│       │   └── import-export/      # Membre 8 — Import & Export
│       ├── hooks/                  # Hooks partagés
│       ├── navigation/             # Membre 8 — React Navigation
│       └── utils/
│
├── backend/                        # Serveur Node.js/Express
│   ├── app.js                      # Membre 4
│   ├── routes/                     # Membres 1, 2, 4
│   ├── services/                   # Membres 1, 2, 4, 5
│   ├── middlewares/                # Membre 4
│   └── config/                     # Membre 4
│
├── docs/
│   └── api.md                      # Documentation des routes API
│
└── README.md
```

---

> ⚠️ **Priorité absolue :** Les Membres 1, 2 et 4 doivent livrer leurs APIs en premier.  
> Les Membres 3, 5, 6, 7, 8 dépendent de ces APIs pour intégrer leurs features côté mobile.  
> Commencer par monter le backend avant de toucher au mobile.
