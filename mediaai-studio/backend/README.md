# MediaAI Studio — Backend (API Gateway)

API Express.js qui orchestre les appels aux services d'intelligence
artificielle (Replicate, Google Gemini, OpenAI, ElevenLabs) pour le compte
de l'application mobile MediaAI Studio.

## Installation

```bash
cd backend
npm install
cp .env.example .env
```

Renseigner ensuite dans `.env` les clés API suivantes (voir `.env.example`
pour les liens d'inscription de chaque service) :

| Variable | Service | Requis pour |
|---|---|---|
| `CLOUDINARY_CLOUD_NAME` / `_API_KEY` / `_API_SECRET` | Cloudinary | Stockage de tous les médias générés (obligatoire) |
| `REPLICATE_API_TOKEN` | Replicate | Deepfake / face-swap (Membre 1) |
| `GEMINI_API_KEY` | Google Gemini | Édition sémantique d'image (Membre 1) |
| `OPENAI_API_KEY` | OpenAI | Text-to-Speech et Speech-to-Text (Membre 2) |
| `ELEVENLABS_API_KEY` | ElevenLabs | Modification de voix — optionnel (Membre 2) |

## Lancer le serveur

```bash
npm run dev      # avec rechargement automatique (nodemon)
# ou
npm start        # en production
```

Le serveur démarre sur `http://localhost:3000` par défaut.
Vérification rapide : `http://localhost:3000/health`

⚠️ Pour que l'application mobile (émulateur ou téléphone physique) puisse
joindre ce serveur, il faut renseigner l'**adresse IP locale** de cette
machine (pas `localhost`) dans `mobile/.env` → `API_BASE_URL`.

## Structure du projet

```
backend/
├── server.js              Point d'entrée (écoute HTTP)
├── app.js                 Configuration Express + montage des routes
├── config/
│   ├── env.js              Lecture/validation des variables d'environnement
│   └── cloudinary.js        Client Cloudinary partagé
├── middlewares/
│   ├── errorHandler.js      Gestion centralisée des erreurs (classe ApiError)
│   └── upload.js            Configuration Multer pour les uploads
├── routes/
│   ├── index.js             Montage de toutes les routes
│   ├── ai.routes.js         Membre 1 — Deepfake & édition sémantique
│   ├── voice.routes.js      Membre 2 — TTS / STT / modification de voix
│   └── image.routes.js      Membre 5 — Filtres (squelette à compléter)
└── services/
    ├── deepfakeService.js          Membre 1
    ├── semanticEditService.js      Membre 1
    ├── ttsService.js                Membre 2
    ├── sttService.js                Membre 2
    ├── voiceModService.js           Membre 2
    └── imageProcessingService.js   Membre 5 (squelette à compléter)
```

Voir [`docs/api.md`](../docs/api.md) à la racine du dépôt pour le détail
complet de chaque endpoint (paramètres, exemples de réponses, codes
d'erreur).

## Répartition du travail backend

| Membre | Responsabilité | Statut dans ce dépôt |
|---|---|---|
| 1 | Deepfake & édition sémantique d'image | ✅ Implémenté |
| 2 | Voix : TTS, STT, modification de voix | ✅ Implémenté |
| 4 | Infrastructure serveur (Express, Multer, Cloudinary, gestion d'erreurs) | ✅ Squelette fonctionnel fourni — à enrichir (sécurité, logs) |
| 5 | Filtres & traitement d'image | ⚠️ Squelette à compléter |

## Notes techniques importantes

- **Tous les services IA externes sont appelés depuis le backend, jamais
  depuis le mobile directement** — c'est une exigence du cahier des charges
  (sécurisation des clés API).
- Les fichiers uploadés sont stockés temporairement dans `uploads/tmp/`
  puis systématiquement supprimés après traitement (`cleanupTmpFile`),
  qu'il y ait succès ou erreur (bloc `finally` dans chaque route).
- Toute erreur métier doit être levée avec `throw new ApiError(code, message)`
  (voir `middlewares/errorHandler.js`) pour bénéficier du format de réponse
  JSON homogène attendu par le mobile.
