// config/env.js
// Chargement et validation centralisée des variables d'environnement.
// Membre 4 — Backend Core (squelette fourni pour débloquer Membres 1, 2, 5)
//
// Toutes les clés API et secrets passent par ce fichier.
// Aucun service ne doit lire process.env directement.

require('dotenv').config();

/**
 * Lit une variable d'environnement et lève une erreur claire si elle
 * est absente et marquée comme requise.
 * @param {string} key - Nom de la variable
 * @param {{ required?: boolean, fallback?: string }} options
 */
function readEnv(key, { required = false, fallback = undefined } = {}) {
  const value = process.env[key] ?? fallback;
  if (required && !value) {
    throw new Error(
      `[config/env] Variable d'environnement manquante : ${key}. ` +
      `Copiez .env.example vers .env et renseignez la valeur.`
    );
  }
  return value;
}

const env = {
  // ── Serveur ──────────────────────────────────────────────────────────────
  PORT: readEnv('PORT', { fallback: '3000' }),
  NODE_ENV: readEnv('NODE_ENV', { fallback: 'development' }),

  // ── Cloudinary (stockage médias) — Membre 4 ────────────────────────────
  CLOUDINARY_CLOUD_NAME: readEnv('CLOUDINARY_CLOUD_NAME'),
  CLOUDINARY_API_KEY: readEnv('CLOUDINARY_API_KEY'),
  CLOUDINARY_API_SECRET: readEnv('CLOUDINARY_API_SECRET'),

  // ── IA Image : Deepfake & édition sémantique — Membre 1 ────────────────
  // Choix retenu : Replicate (hébergement de modèles open-source) +
  // Google Gemini pour l'édition sémantique guidée par texte.
  REPLICATE_API_TOKEN: readEnv('REPLICATE_API_TOKEN'),
  GEMINI_API_KEY: readEnv('GEMINI_API_KEY'),

  // ── IA Voix : TTS / STT / Voice modification — Membre 2 ────────────────
  // Choix retenu : OpenAI (Whisper pour STT, TTS API pour la synthèse)
  // + ElevenLabs pour la modification/clonage de voix (optionnel).
  OPENAI_API_KEY: readEnv('OPENAI_API_KEY'),
  ELEVENLABS_API_KEY: readEnv('ELEVENLABS_API_KEY', { fallback: '' }),

  // ── Limites d'upload ─────────────────────────────────────────────────────
  MAX_UPLOAD_SIZE_MB: Number(readEnv('MAX_UPLOAD_SIZE_MB', { fallback: '25' })),
};

module.exports = env;
