// routes/image.routes.js
// Membre 5 — Filtres, Effets Visuels & Traitement d'image
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 5.
// Ce fichier est déjà monté dans routes/index.js sous le préfixe /api/image,
// il suffit d'implémenter les routes ci-dessous sans toucher au montage.
//
// Rappel des livrables attendus (voir README.md) :
//   - Route POST /api/image/filter pour les traitements lourds côté backend
//   - Service imageProcessingService.js avec sharp ou jimp
//
// Exemple de structure à suivre (même pattern que ai.routes.js) :
//
// const express = require('express');
// const router = express.Router();
// const { upload, cleanupTmpFile } = require('../middlewares/upload');
// const { ApiError } = require('../middlewares/errorHandler');
// const { applyFilter } = require('../services/imageProcessingService');
//
// router.post('/filter', upload.single('image'), async (req, res, next) => {
//   const imageFile = req.file;
//   try {
//     if (!imageFile) throw new ApiError(400, 'Le fichier "image" est requis.');
//     const { filterName } = req.body;
//     const { resultUrl } = await applyFilter(imageFile.path, filterName);
//     res.json({ success: true, data: { resultUrl } });
//   } catch (err) {
//     next(err);
//   } finally {
//     if (imageFile) cleanupTmpFile(imageFile.path);
//   }
// });
//
// module.exports = router;

const express = require('express');
const router = express.Router();

// TODO Membre 5 : implémenter la route POST /filter (voir exemple ci-dessus)

module.exports = router;
