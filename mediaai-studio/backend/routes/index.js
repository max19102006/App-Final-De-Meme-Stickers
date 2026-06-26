// routes/index.js
// Routeur central — monte les routes de chaque membre sous leur préfixe.
//
// ⚠️ MEMBRE 4 : fichier fourni et déjà câblé avec les routes des Membres
// 1, 2 et 5 pour débloquer leur travail. Si tu ajoutes d'autres routes
// (auth, users, etc.), monte-les ici de la même façon.

const express = require('express');
const router = express.Router();

const aiRoutes = require('./ai.routes');         // Membre 1 — Deepfake & édition sémantique
const voiceRoutes = require('./voice.routes');     // Membre 2 — TTS / STT / modification voix
const imageRoutes = require('./image.routes');     // Membre 5 — Filtres & traitement d'image

router.use('/ai', aiRoutes);
router.use('/voice', voiceRoutes);
router.use('/image', imageRoutes);

module.exports = router;
