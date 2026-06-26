// services/sttService.js
// Membre 2 — Speech-to-Text
//
// Transcrit une note vocale enregistrée sur le téléphone en texte.
// Choix technique : OpenAI Whisper API ("whisper-1"), très robuste sur
// le français et les accents, ce qui est essentiel pour le "Voice-to-Meme"
// et la barre de commande vocale du Membre 6.

const OpenAI = require('openai');
const fs = require('fs');
const env = require('../config/env');
const { ApiError } = require('../middlewares/errorHandler');

const openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });

/**
 * Transcrit un fichier audio en texte.
 *
 * @param {string} audioFilePath - chemin local du fichier audio (m4a, mp3, wav, webm…)
 * @param {string} [language='fr'] - code langue ISO pour guider la transcription
 * @returns {Promise<{ text: string }>}
 */
async function speechToText(audioFilePath, language = 'fr') {
  if (!audioFilePath) {
    throw new ApiError(400, 'Le fichier audio est requis pour la transcription.');
  }

  let transcription;
  try {
    transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(audioFilePath),
      model: 'whisper-1',
      language,
    });
  } catch (err) {
    throw new ApiError(502, 'Le service de transcription vocale est indisponible.', {
      cause: err.message,
    });
  }

  const text = transcription?.text?.trim();

  if (!text) {
    throw new ApiError(422, "Aucune parole n'a été détectée dans l'enregistrement.");
  }

  return { text };
}

module.exports = { speechToText };
