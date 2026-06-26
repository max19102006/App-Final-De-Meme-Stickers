// services/semanticEditService.js
// Membre 1 — Intégration IA : Édition Sémantique
//
// Permet de modifier un élément précis d'une image via une instruction
// textuelle en langage naturel (ex : "ajoute des lunettes otaku",
// "change le fond en plage", "rends le ciel orange").
//
// Choix technique : Google Gemini 2.0 Flash (modalité image-to-image)
// via l'API officielle @google/genai. Gemini accepte une image en entrée
// et une instruction texte, puis renvoie une image modifiée — exactement
// le besoin du "Status Remixer" / édition sémantique demandé par le prof.

const { GoogleGenAI } = require('@google/genai');
const fs = require('fs');
const env = require('../config/env');
const { uploadToCloudinary } = require('../config/cloudinary');
const { ApiError } = require('../middlewares/errorHandler');

const genAI = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

const IMAGE_MODEL = 'gemini-2.0-flash-exp-image-generation';

/**
 * Applique une modification sémantique sur une image à partir d'une
 * instruction en langage naturel.
 *
 * @param {string} imagePath - chemin local de l'image source
 * @param {string} instruction - instruction utilisateur, ex: "ajoute des lunettes otaku"
 * @returns {Promise<{ resultUrl: string, mimeType: string }>}
 */
async function editImageSemantic(imagePath, instruction) {
  if (!instruction || !instruction.trim()) {
    throw new ApiError(400, "L'instruction d'édition est requise (ex: \"ajoute des lunettes\").");
  }

  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = imageBuffer.toString('base64');
  const mimeType = guessMimeType(imagePath);

  let response;
  try {
    response = await genAI.models.generateContent({
      model: IMAGE_MODEL,
      contents: [
        {
          role: 'user',
          parts: [
            { text: buildPrompt(instruction) },
            { inlineData: { mimeType, data: base64Image } },
          ],
        },
      ],
      config: { responseModalities: ['IMAGE', 'TEXT'] },
    });
  } catch (err) {
    throw new ApiError(502, "Le service IA d'édition sémantique est indisponible.", {
      cause: err.message,
    });
  }

  // Extraire la partie image de la réponse Gemini
  const parts = response?.candidates?.[0]?.content?.parts ?? [];
  const imagePart = parts.find((p) => p.inlineData);

  if (!imagePart) {
    throw new ApiError(502, "L'IA n'a pas renvoyé d'image modifiée. Reformulez l'instruction.");
  }

  // Sauvegarder temporairement le résultat pour l'uploader sur Cloudinary
  const outputBuffer = Buffer.from(imagePart.inlineData.data, 'base64');
  const tmpOutputPath = `${imagePath}.edited.png`;
  fs.writeFileSync(tmpOutputPath, outputBuffer);

  let upload;
  try {
    upload = await uploadToCloudinary(tmpOutputPath, {
      folder: 'mediaai-studio/semantic-edit',
    });
  } finally {
    fs.unlink(tmpOutputPath, () => {});
  }

  return { resultUrl: upload.url, mimeType: imagePart.inlineData.mimeType };
}

/**
 * Construit le prompt envoyé à Gemini en encadrant l'instruction brute
 * de l'utilisateur pour de meilleurs résultats (édition localisée,
 * conservation du reste de l'image).
 */
function buildPrompt(instruction) {
  return (
    `Édite cette image selon l'instruction suivante, en modifiant ` +
    `UNIQUEMENT l'élément concerné et en conservant le reste de l'image ` +
    `identique : "${instruction.trim()}". Renvoie l'image modifiée.`
  );
}

function guessMimeType(filePath) {
  const ext = filePath.split('.').pop().toLowerCase();
  const map = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
  return map[ext] ?? 'image/jpeg';
}

module.exports = { editImageSemantic };
