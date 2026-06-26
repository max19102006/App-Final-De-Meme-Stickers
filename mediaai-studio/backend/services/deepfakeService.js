// services/deepfakeService.js
// Membre 1 — Intégration IA : Deepfake & Édition Sémantique
//
// Remplacement de visage sur un sticker via un modèle hébergé sur Replicate
// (https://replicate.com). Replicate expose des modèles open-source de
// face-swap (ex: "face-swap" de la communauté) derrière une API REST simple,
// ce qui évite d'héberger un modèle lourd nous-mêmes.
//
// Flux :
//   1. L'app mobile envoie 2 images : l'image source (sticker à modifier)
//      et l'image du visage cible.
//   2. On uploade les deux sur Cloudinary pour obtenir des URLs publiques
//      (Replicate a besoin d'URLs accessibles, pas de fichiers bruts).
//   3. On appelle le modèle Replicate avec ces deux URLs.
//   4. On récupère l'URL du résultat et on la renvoie à l'app.

const Replicate = require('replicate');
const env = require('../config/env');
const { uploadToCloudinary } = require('../config/cloudinary');
const { ApiError } = require('../middlewares/errorHandler');

const replicate = new Replicate({ auth: env.REPLICATE_API_TOKEN });

// Modèle de face-swap utilisé (version figée pour la reproductibilité).
// Référence : https://replicate.com/explore?query=face+swap
const FACE_SWAP_MODEL =
  'cdingram/face-swap:d1d6ea8c8be89d664a07a457526f7128109dee7113c12d3d49185bf9c70f8e8';

/**
 * Remplace le visage présent dans `sourceImagePath` par celui présent
 * dans `targetFacePath`.
 *
 * @param {string} sourceImagePath - chemin local du sticker à modifier
 * @param {string} targetFacePath  - chemin local de l'image du visage cible
 * @returns {Promise<{ resultUrl: string }>}
 */
async function swapFace(sourceImagePath, targetFacePath) {
  // 1. Héberger temporairement les deux images pour que Replicate y accède
  const [sourceUpload, targetUpload] = await Promise.all([
    uploadToCloudinary(sourceImagePath, { folder: 'mediaai-studio/deepfake-input' }),
    uploadToCloudinary(targetImagePath_safe(targetFacePath), { folder: 'mediaai-studio/deepfake-input' }),
  ]);

  // 2. Lancer la prédiction sur Replicate
  let output;
  try {
    output = await replicate.run(FACE_SWAP_MODEL, {
      input: {
        swap_image: targetUpload.url, // visage à insérer
        input_image: sourceUpload.url, // image dans laquelle on insère le visage
      },
    });
  } catch (err) {
    throw new ApiError(502, "Le service IA de deepfake n'a pas pu traiter l'image.", {
      cause: err.message,
    });
  }

  // Replicate retourne soit une chaîne (URL) soit un tableau selon le modèle
  const resultUrl = Array.isArray(output) ? output[0] : output;

  if (!resultUrl) {
    throw new ApiError(502, 'Le service IA de deepfake a renvoyé un résultat vide.');
  }

  return { resultUrl };
}

// Petite garde défensive : multer place le fichier sur disque, on s'assure
// juste que le chemin reçu est bien une chaîne valide avant l'upload.
function targetImagePath_safe(p) {
  if (!p || typeof p !== 'string') {
    throw new ApiError(400, "Le fichier du visage cible est manquant ou invalide.");
  }
  return p;
}

module.exports = { swapFace };
