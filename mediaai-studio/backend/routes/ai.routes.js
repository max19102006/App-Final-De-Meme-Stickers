// routes/ai.routes.js
// Membre 1 — Routes IA : Deepfake & Édition Sémantique
//
// Toutes ces routes attendent du multipart/form-data (upload Multer)
// car elles reçoivent des images depuis l'app mobile.

const express = require('express');
const router = express.Router();

const { upload, cleanupTmpFile } = require('../middlewares/upload');
const { ApiError } = require('../middlewares/errorHandler');
const { swapFace } = require('../services/deepfakeService');
const { editImageSemantic } = require('../services/semanticEditService');

/**
 * POST /api/ai/deepfake
 * Champs attendus (multipart/form-data) :
 *   - sourceImage : fichier image (le sticker/image à modifier)
 *   - targetFace  : fichier image (le visage à insérer)
 *
 * Réponse :
 *   { success: true, data: { resultUrl: string } }
 */
router.post(
  '/deepfake',
  upload.fields([
    { name: 'sourceImage', maxCount: 1 },
    { name: 'targetFace', maxCount: 1 },
  ]),
  async (req, res, next) => {
    const sourceFile = req.files?.sourceImage?.[0];
    const targetFile = req.files?.targetFace?.[0];

    try {
      if (!sourceFile || !targetFile) {
        throw new ApiError(400, 'Les fichiers "sourceImage" et "targetFace" sont requis.');
      }

      const { resultUrl } = await swapFace(sourceFile.path, targetFile.path);

      res.json({ success: true, data: { resultUrl } });
    } catch (err) {
      next(err);
    } finally {
      if (sourceFile) cleanupTmpFile(sourceFile.path);
      if (targetFile) cleanupTmpFile(targetFile.path);
    }
  }
);

/**
 * POST /api/ai/semantic-edit
 * Champs attendus (multipart/form-data) :
 *   - image       : fichier image à modifier
 *   - instruction : texte (champ form-data classique), ex: "ajoute des lunettes otaku"
 *
 * Réponse :
 *   { success: true, data: { resultUrl: string } }
 */
router.post('/semantic-edit', upload.single('image'), async (req, res, next) => {
  const imageFile = req.file;

  try {
    if (!imageFile) {
      throw new ApiError(400, 'Le fichier "image" est requis.');
    }

    const { instruction } = req.body;
    const { resultUrl } = await editImageSemantic(imageFile.path, instruction);

    res.json({ success: true, data: { resultUrl } });
  } catch (err) {
    next(err);
  } finally {
    if (imageFile) cleanupTmpFile(imageFile.path);
  }
});

module.exports = router;
