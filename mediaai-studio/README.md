# MediaAI Studio — Générateur de Mèmes Multimodal

Projet de fin d'année — Développement Mobile (ICT202 G1 / G2)

Application mobile capable de capter le contexte d'une discussion ou d'un
média (texte, audio, image) et de générer automatiquement du contenu
humoristique prêt à être partagé en statut ou en message, en s'appuyant
sur des services d'intelligence artificielle externes orchestrés par une
API backend dédiée.

## Sommaire

- [Les 3 parcours utilisateur du cahier des charges](#les-3-parcours-utilisateur-du-cahier-des-charges)
- [Conformité détaillée au cahier des charges](#conformité-détaillée-au-cahier-des-charges)
- [Architecture générale](#architecture-générale)
- [Démarrage rapide](#démarrage-rapide)
- [Répartition de l'équipe](#répartition-de-léquipe)
- [Documentation détaillée](#documentation-détaillée)

---

## Les 3 parcours utilisateur du cahier des charges

L'application implémente exactement les 3 fonctionnalités du noyau central
(Core) demandées dans le sujet, chacune accessible depuis un bouton dédié
sur l'écran d'accueil (`HomeScreen.tsx`).

### 1. Context Reader (texte → meme)

L'utilisateur saisit ou colle un extrait de discussion dans un champ texte.
L'application envoie ce texte au backend, qui analyse le ton et la
situation via Google Gemini, puis génère en retour une image de meme
adaptée au contexte.

```
Utilisateur tape un extrait de discussion
        ↓
POST /api/ai/semantic-edit  (instruction = texte de la discussion)
        ↓
Gemini génère une image humoristique adaptée
        ↓
R�sultat affiché dans le CanvasEditor, prêt à être édité/exporté
```

### 2. Voice-to-Meme (audio → transcription → meme sous-titré)

L'utilisateur enregistre une note vocale. Le backend transcrit l'audio en
texte (Speech-to-Text via OpenAI Whisper), analyse le contenu, puis
propose une image humoristique avec la transcription affichée en
sous-titre sur l'image.

```
Utilisateur enregistre une note vocale
        ↓
POST /api/voice/stt  →  { text: "transcription de l'audio" }
        ↓
POST /api/ai/semantic-edit  (instruction = texte transcrit)
        ↓
R�sultat affiché dans le CanvasEditor avec la transcription
ajoutée automatiquement comme bloc de texte (sous-titre)
```

### 3. Status Remixer (image → ajout de texte/modifications IA)

L'utilisateur importe une image depuis sa galerie. L'application permet
d'y ajouter du texte généré par l'IA (ou saisi manuellement) et/ou
d'appliquer des modifications visuelles via une instruction en langage
naturel.

```
Utilisateur importe une image depuis la galerie
        ↓
CanvasEditor affiche l'image en fond
        ↓
Ajout de texte (TextElement/TextPanel) et/ou
instruction de retouche → POST /api/ai/semantic-edit
        ↓
Export final (capture + sauvegarde/partage)
```

---

## Conformité détaillée au cahier des charges

| Exigence du cahier des charges | Implémentation dans ce dépôt |
|---|---|
| Application mobile cross-platform (React Native) | `mobile/` — React Native CLI |
| Backend Express.js orchestrant les requêtes IA | `backend/` — Express + Multer + Cloudinary |
| **Context Reader** | `HomeScreen` → champ texte → `semanticEditService.js` (Membre 1) |
| **Voice-to-Meme** | `sttService.js` (Membre 2) → transcription → `semanticEditService.js` (Membre 1) → sous-titre via `TextElement` (Membre 7) |
| **Status Remixer** | `MediaPicker` (Membre 8) → `CanvasEditor` (Membre 3) → édition texte (Membre 7) et/ou retouche IA (Membre 1) |
| Manipulation de flux multimédias (photo, audio, upload) | `MediaPicker`, enregistrement audio (Membre 2/6), `Multer` côté backend |
| Intégration IA (NLP, Speech-to-Text, Computer Vision) | OpenAI Whisper (STT), OpenAI TTS, Google Gemini (analyse + génération d'image), Replicate (deepfake, extension) |
| Gestion des permissions caméra/micro et partage | `react-native-image-picker`, `@react-native-voice/voice`, `Share` API (Membre 8) |
| **Bonus — Share Intent** | Point d'extension prévu dans `MediaPicker`/navigation (Membre 8) |
| **Bonus — Génération d'image par IA** | Google Gemini 2.0 Flash en mode image-to-image |
| **Bonus — Localisation culturelle** | Prompt adaptable dans `semanticEditService.js` pour intégrer expressions/références locales |
| Documentation README claire | Ce fichier + `backend/README.md` + `mobile/README.md` + `docs/api.md` |

---

## Architecture générale

```
                      ┌─────────────────────────┐
                      │   Application Mobile     │
                      │   (React Native CLI)     │
                      │  Context Reader          │
                      │  Voice-to-Meme           │
                      │  Status Remixer          │
                      └────────────┬─────────────┘
                                   │ HTTP (multipart/json)
                                   ▼
                      ┌─────────────────────────┐
                      │   Backend Express.js     │
                      │   (API Gateway)          │
                      └──────┬──────┬──────┬─────┘
                             │      │      │
                  ┌──────────┘      │      └──────────┐
                  ▼                 ▼                 ▼
          ┌───────────────┐ ┌──────────────┐ ┌─────────────────┐
          │ Replicate     │ │ OpenAI       │ │ Google Gemini    │
          │ (Deepfake)    │ │ (TTS / STT)  │ │ (Analyse+Image)  │
          └───────────────┘ └──────────────┘ └─────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Cloudinary     │
                    │ (stockage médias)│
                    └─────────────────┘
```

Le mobile n'appelle **jamais directement** un service d'IA externe — tout
passe par le backend, qui centralise les clés API (sécurité) et la logique
métier, conformément à l'exigence du cahier des charges sur l'architecture.

## Démarrage rapide

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Renseigner les clés API dans .env — voir backend/README.md
npm run dev
```

### 2. Application mobile

```bash
cd mobile
npm install
cp .env.example .env
# Renseigner API_BASE_URL avec l'IP locale de la machine du backend
npx react-native run-android
```

Instructions détaillées (configuration des clés API, dépannage, structure
des dossiers) : voir [`backend/README.md`](backend/README.md) et
[`mobile/README.md`](mobile/README.md).

## Répartition de l'équipe

| # | Périmètre | Contribue à | Statut |
|---|---|---|---|
| 1 | Backend IA Image : analyse de contexte & génération/édition d'image | Context Reader, Voice-to-Meme, Status Remixer | ✅ Implémenté |
| 2 | Backend IA Voix : Speech-to-Text, Text-to-Speech | Voice-to-Meme | ✅ Implémenté |
| 3 | Mobile — Éditeur Visuel (canvas, gestes, undo/redo) | Status Remixer (composition finale) | ✅ Implémenté |
| 4 | Backend Core (Express, Multer, Cloudinary, erreurs) | Les 3 parcours (infrastructure commune) | ✅ Squelette fonctionnel fourni |
| 5 | Filtres & traitement d'image | Status Remixer (retouches visuelles) | ⚠️ Squelette à compléter |
| 6 | Commandes vocales & barre de prompt | Context Reader (saisie texte), Voice-to-Meme (déclenchement) | ⚠️ Squelette à compléter |
| 7 | Édition de texte & typographie | Status Remixer, sous-titre du Voice-to-Meme | ✅ Implémenté |
| 8 | Navigation, écran d'accueil, import & export | Point d'entrée des 3 parcours + partage final | ⚠️ Squelette à compléter |

Les fichiers marqués "Squelette à compléter" contiennent chacun :
- Un en-tête expliquant précisément la responsabilité attendue
- Un exemple d'implémentation commenté à titre de guide
- Les points d'intégration exacts avec le reste du code déjà fonctionnel,
  y compris leur rattachement explicite à l'un des 3 parcours ci-dessus

## Documentation détaillée

| Document | Contenu |
|---|---|
| [`backend/README.md`](backend/README.md) | Installation backend, variables d'environnement, structure des dossiers |
| [`mobile/README.md`](mobile/README.md) | Installation mobile, structure des dossiers, fonctionnement de l'éditeur |
| [`docs/api.md`](docs/api.md) | Référence complète de tous les endpoints de l'API (paramètres, réponses, erreurs) |

## Livrables du projet

1. **Code source** — ce dépôt, organisé en deux sous-projets (`backend/`,
   `mobile/`), avec historique de commits par branche/membre.
2. **Documentation** — présent README + READMEs spécifiques + référence API.
3. **Démonstration vidéo** (3 à 5 minutes) — montrant les 3 parcours
   utilisateurs (Context Reader, Voice-to-Meme, Status Remixer)
   directement sur un téléphone physique ou un émulateur, conformément
   au cahier des charges.

---

*Projet ICT202 — Développement Mobile*
