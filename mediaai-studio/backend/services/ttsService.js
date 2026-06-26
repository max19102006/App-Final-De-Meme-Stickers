// services/ttsService.js
// Membre 2 — Text-to-Speech
//
// Convertit un texte en fichier audio. Choix technique : OpenAI TTS API
// (modèle "tts-1"), simple à intégrer et nativement multilingue (français
// compris), ce qui correspond aux usages du "Voice-to-Meme".

const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');
const env = require('../config/env');
const { uploadToCloudinary } = require('../config/cloudinary');
const { ApiError } = require('../middlewares/errorHandler');

const openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });

// Voix disponibles côté OpenAI TTS — exposées telles quelles à l'app mobile
// pour que l'utilisateur puisse choisir un timbre.
const AVAILABLE_VOICES = ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'];

/**
 * Génère un fichier audio à partir d'un texte.
 *
 * @param {string} text - texte à synthétiser
 * @param {string} [voice='nova'] - voix OpenAI à utiliser
 * @returns {Promise<{ resultUrl: string }>}
 */
async function textToSpeech(text, voice = 'nova') {
  if (!text || !text.trim()) {
    throw new ApiError(400, 'Le champ "text" est requis pour la synthèse vocale.');
  }

  const selectedVoice = AVAILABLE_VOICES.includes(voice) ? voice : 'nova';

  let response;
  try {
    response = await openai.audio.speech.create({
      model: 'tts-1',
      voice: selectedVoice,
      input: text.trim(),
      response_format: 'mp3',
    });
  } catch (err) {
    throw new ApiError(502, 'Le service de synthèse vocale est indisponible.', {
      cause: err.message,
    });
  }

  // Le SDK OpenAI renvoie un stream — on l'écrit dans un fichier temporaire
  const tmpPath = path.join(
    __dirname,
    '..',
    'uploads',
    'tmp',
    `tts-${Date.now()}.mp3`
  );
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(tmpPath, buffer);

  let upload;
  try {
    upload = await uploadToCloudinary(tmpPath, {
      folder: 'mediaai-studio/tts',
      resourceType: 'video', // Cloudinary traite l'audio sous resource_type "video"
    });
  } finally {
    fs.unlink(tmpPath, () => {});
  }

  return { resultUrl: upload.url };
}

module.exports = { textToSpeech, AVAILABLE_VOICES };
