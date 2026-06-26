// services/voiceModService.js
// Membre 2 — Modification de voix sur un audio existant
//
// Transforme le timbre d'un audio existant (ex : voix robotique, voix
// déformée façon "meme") sans repartir d'un texte. Choix technique :
// ElevenLabs Speech-to-Speech API, spécialisée dans la transformation
// de voix à partir d'un audio source (pas seulement du texte vers la voix).
//
// Si la clé ElevenLabs n'est pas configurée (fonctionnalité optionnelle),
// le service lève une erreur claire plutôt que de planter silencieusement.

const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const path = require('path');
const env = require('../config/env');
const { uploadToCloudinary } = require('../config/cloudinary');
const { ApiError } = require('../middlewares/errorHandler');

const ELEVENLABS_BASE_URL = 'https://api.elevenlabs.io/v1';

// Voix ElevenLabs pré-configurées proposées dans l'app (IDs publics de
// la bibliothèque par défaut ElevenLabs — à ajuster une fois le compte créé).
const VOICE_PRESETS = {
  robot: '21m00Tcm4TlvDq8ikWAM',
  deep: 'AZnzlk1XvdvUeBnXmlld',
  comique: 'EXAVITQu4vr4xnSDxMaL',
};

/**
 * Applique une transformation de voix sur un fichier audio existant.
 *
 * @param {string} audioFilePath - chemin local de l'audio source
 * @param {string} [voicePreset='robot'] - clé parmi VOICE_PRESETS
 * @returns {Promise<{ resultUrl: string }>}
 */
async function modifyVoice(audioFilePath, voicePreset = 'robot') {
  if (!env.ELEVENLABS_API_KEY) {
    throw new ApiError(
      501,
      'La modification de voix nécessite une clé ELEVENLABS_API_KEY configurée dans .env.'
    );
  }

  const voiceId = VOICE_PRESETS[voicePreset] ?? VOICE_PRESETS.robot;

  const form = new FormData();
  form.append('audio', fs.createReadStream(audioFilePath));
  form.append('model_id', 'eleven_english_sts_v2');

  let response;
  try {
    response = await axios.post(
      `${ELEVENLABS_BASE_URL}/speech-to-speech/${voiceId}`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          'xi-api-key': env.ELEVENLABS_API_KEY,
        },
        responseType: 'arraybuffer',
      }
    );
  } catch (err) {
    throw new ApiError(502, 'Le service de modification de voix est indisponible.', {
      cause: err.message,
    });
  }

  const tmpPath = path.join(
    __dirname,
    '..',
    'uploads',
    'tmp',
    `voicemod-${Date.now()}.mp3`
  );
  fs.writeFileSync(tmpPath, response.data);

  let upload;
  try {
    upload = await uploadToCloudinary(tmpPath, {
      folder: 'mediaai-studio/voice-mod',
      resourceType: 'video',
    });
  } finally {
    fs.unlink(tmpPath, () => {});
  }

  return { resultUrl: upload.url };
}

module.exports = { modifyVoice, VOICE_PRESETS };
