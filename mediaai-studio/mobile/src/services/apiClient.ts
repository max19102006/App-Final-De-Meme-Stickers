// services/apiClient.ts
// Client HTTP partagé pour parler au backend Express.
//
// Fourni en base commune (toute l'équipe en a besoin) mais câblé ici
// avec les endpoints des Membres 1 et 2 dont je suis responsable.
// Le Membre 8 pourra ajouter ses propres endpoints (export, galerie…)
// en suivant exactement le même pattern.
//
// ⚠️ Renseigner API_BASE_URL dans .env mobile (voir .env.example) avec
// l'IP locale de la machine qui fait tourner le backend, ex:
// http://192.168.1.42:3000 — "localhost" ne fonctionne PAS depuis un
// téléphone physique ou un émulateur Android.

import Config from 'react-native-config';

const BASE_URL = Config.API_BASE_URL ?? 'http://localhost:3000';

export class ApiClientError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  const json = await response.json().catch(() => null);

  if (!response.ok) {
    const message = json?.error?.message ?? `Erreur serveur (${response.status})`;
    throw new ApiClientError(response.status, message);
  }

  return json.data as T;
}

/**
 * Construit un FormData prêt à être envoyé en multipart depuis React
 * Native — la forme attendue par les fichiers issus de la caméra/galerie
 * ou de react-native-audio-recorder-player diffère du Web.
 */
function buildFormData(fields: Record<string, string | { uri: string; name: string; type: string }>) {
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (typeof value === 'string') {
      form.append(key, value);
    } else {
      // @ts-expect-error — la signature FormData de React Native accepte
      // cet objet { uri, name, type }, contrairement au DOM standard.
      form.append(key, value);
    }
  });
  return form;
}

// ── Membre 1 — Deepfake & édition sémantique ───────────────────────────────

export async function requestFaceSwap(sourceImage: { uri: string }, targetFace: { uri: string }) {
  const form = buildFormData({
    sourceImage: { uri: sourceImage.uri, name: 'source.jpg', type: 'image/jpeg' },
    targetFace: { uri: targetFace.uri, name: 'target.jpg', type: 'image/jpeg' },
  });

  const response = await fetch(`${BASE_URL}/api/ai/deepfake`, { method: 'POST', body: form });
  return parseResponse<{ resultUrl: string }>(response);
}

export async function requestSemanticEdit(image: { uri: string }, instruction: string) {
  const form = buildFormData({
    image: { uri: image.uri, name: 'image.jpg', type: 'image/jpeg' },
    instruction,
  });

  const response = await fetch(`${BASE_URL}/api/ai/semantic-edit`, { method: 'POST', body: form });
  return parseResponse<{ resultUrl: string }>(response);
}

// ── Membre 2 — Voix : TTS / STT / Modification de voix ─────────────────────

export async function requestTextToSpeech(text: string, voice?: string) {
  const response = await fetch(`${BASE_URL}/api/voice/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice }),
  });
  return parseResponse<{ resultUrl: string }>(response);
}

export async function requestSpeechToText(audio: { uri: string }, language = 'fr') {
  const form = buildFormData({
    audio: { uri: audio.uri, name: 'recording.m4a', type: 'audio/m4a' },
    language,
  });

  const response = await fetch(`${BASE_URL}/api/voice/stt`, { method: 'POST', body: form });
  return parseResponse<{ text: string }>(response);
}

export async function requestVoiceModification(audio: { uri: string }, voicePreset = 'robot') {
  const form = buildFormData({
    audio: { uri: audio.uri, name: 'recording.m4a', type: 'audio/m4a' },
    voicePreset,
  });

  const response = await fetch(`${BASE_URL}/api/voice/modify`, { method: 'POST', body: form });
  return parseResponse<{ resultUrl: string }>(response);
}
