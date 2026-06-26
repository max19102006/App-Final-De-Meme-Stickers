// routes/voice.routes.js
// Membre 2 — Routes Voix : TTS, STT, Modification de voix

const express = require('express');
const router = express.Router();

const { upload, cleanupTmpFile } = require('../middlewares/upload');
const { ApiError } = require('../middlewares/errorHandler');
const { textToSpeech, AVAILABLE_VOICES } = require('../services/ttsService');
const { speechToText } = require('../services/sttService');
const { modifyVoice, VOICE_PRESETS } = require('../services/voiceModService');

/**
 * POST /api/voice/tts
 * Corps JSON attendu :
 *   { "text": "Bonjour à tous", "voice": "nova" }   // voice optionnel
 *
 * Réponse :
 *   { success: true, data: { resultUrl: string } }
 */
router.post('/tts', async (req, res, next) => {
  try {
    const { text, voice } = req.body;
    const { resultUrl } = await textToSpeech(text, voice);
    res.json({ success: true, data: { resultUrl } });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/voice/tts/voices
 * Liste les voix disponibles pour le sélecteur côté mobile.
 */
router.get('/tts/voices', (req, res) => {
  res.json({ success: true, data: { voices: AVAILABLE_VOICES } });
});

/**
 * POST /api/voice/stt
 * Champ attendu (multipart/form-data) :
 *   - audio : fichier audio enregistré sur le téléphone (m4a/mp3/wav/webm)
 *
 * Réponse :
 *   { success: true, data: { text: string } }
 */
router.post('/stt', upload.single('audio'), async (req, res, next) => {
  const audioFile = req.file;

  try {
    if (!audioFile) {
      throw new ApiError(400, 'Le fichier "audio" est requis.');
    }

    const { text } = await speechToText(audioFile.path, req.body.language);
    res.json({ success: true, data: { text } });
  } catch (err) {
    next(err);
  } finally {
    if (audioFile) cleanupTmpFile(audioFile.path);
  }
});

/**
 * POST /api/voice/modify
 * Champs attendus (multipart/form-data) :
 *   - audio       : fichier audio source
 *   - voicePreset : 'robot' | 'deep' | 'comique' (optionnel, défaut 'robot')
 *
 * Réponse :
 *   { success: true, data: { resultUrl: string } }
 */
router.post('/modify', upload.single('audio'), async (req, res, next) => {
  const audioFile = req.file;

  try {
    if (!audioFile) {
      throw new ApiError(400, 'Le fichier "audio" est requis.');
    }

    const { resultUrl } = await modifyVoice(audioFile.path, req.body.voicePreset);
    res.json({ success: true, data: { resultUrl } });
  } catch (err) {
    next(err);
  } finally {
    if (audioFile) cleanupTmpFile(audioFile.path);
  }
});

/**
 * GET /api/voice/modify/presets
 * Liste les presets de transformation de voix disponibles.
 */
router.get('/modify/presets', (req, res) => {
  res.json({ success: true, data: { presets: Object.keys(VOICE_PRESETS) } });
});

module.exports = router;
