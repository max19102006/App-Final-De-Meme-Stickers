# Documentation API — MediaAI Studio

Toutes les réponses suivent le format JSON homogène suivant :

**Succès :**
```json
{ "success": true, "data": { ... } }
```

**Erreur :**
```json
{ "success": false, "error": { "message": "Description claire de l'erreur" } }
```

URL de base en local : `http://<IP_LOCALE>:3000/api`

---

## Membre 1 — IA Image : Deepfake & Édition Sémantique

### `POST /api/ai/deepfake`

Remplace le visage présent dans une image source par celui d'une image cible.

**Type de requête :** `multipart/form-data`

| Champ | Type | Requis | Description |
|---|---|---|---|
| `sourceImage` | fichier image | oui | Image dans laquelle le visage sera remplacé |
| `targetFace` | fichier image | oui | Image contenant le visage à insérer |

**Réponse :**
```json
{ "success": true, "data": { "resultUrl": "https://res.cloudinary.com/.../result.png" } }
```

---

### `POST /api/ai/semantic-edit`

Modifie un élément précis d'une image à partir d'une instruction en langage naturel.

**Type de requête :** `multipart/form-data`

| Champ | Type | Requis | Description |
|---|---|---|---|
| `image` | fichier image | oui | Image à modifier |
| `instruction` | texte | oui | Ex : `"ajoute des lunettes otaku"` |

**Réponse :**
```json
{ "success": true, "data": { "resultUrl": "https://res.cloudinary.com/.../edited.png" } }
```

**Erreurs spécifiques :**
- `400` — instruction manquante ou vide
- `502` — l'IA n'a pas réussi à produire d'image modifiée (reformuler l'instruction)

---

## Membre 2 — IA Voix : TTS / STT / Modification de voix

### `POST /api/voice/tts`

Convertit un texte en audio (Text-to-Speech).

**Type de requête :** `application/json`

```json
{ "text": "Bonjour à tous les Camerounais", "voice": "nova" }
```

`voice` est optionnel (défaut `"nova"`). Valeurs possibles : `alloy`, `echo`, `fable`, `onyx`, `nova`, `shimmer`.

**Réponse :**
```json
{ "success": true, "data": { "resultUrl": "https://res.cloudinary.com/.../speech.mp3" } }
```

### `GET /api/voice/tts/voices`

Liste les voix disponibles (pour peupler un sélecteur côté mobile).

```json
{ "success": true, "data": { "voices": ["alloy", "echo", "fable", "onyx", "nova", "shimmer"] } }
```

---

### `POST /api/voice/stt`

Transcrit un enregistrement audio en texte (Speech-to-Text).

**Type de requête :** `multipart/form-data`

| Champ | Type | Requis | Description |
|---|---|---|---|
| `audio` | fichier audio | oui | Note vocale enregistrée sur le téléphone |
| `language` | texte | non | Code langue ISO, défaut `"fr"` |

**Réponse :**
```json
{ "success": true, "data": { "text": "Texte transcrit de la note vocale" } }
```

**Erreurs spécifiques :**
- `422` — aucune parole détectée dans l'enregistrement

---

### `POST /api/voice/modify`

Applique une transformation de timbre sur un audio existant.

**Type de requête :** `multipart/form-data`

| Champ | Type | Requis | Description |
|---|---|---|---|
| `audio` | fichier audio | oui | Audio source à transformer |
| `voicePreset` | texte | non | `robot` \| `deep` \| `comique` (défaut `robot`) |

**Réponse :**
```json
{ "success": true, "data": { "resultUrl": "https://res.cloudinary.com/.../voicemod.mp3" } }
```

**Erreurs spécifiques :**
- `501` — clé `ELEVENLABS_API_KEY` non configurée (fonctionnalité optionnelle désactivée)

### `GET /api/voice/modify/presets`

```json
{ "success": true, "data": { "presets": ["robot", "deep", "comique"] } }
```

---

## Membre 5 — Filtres & traitement d'image *(à compléter par le Membre 5)*

### `POST /api/image/filter`

> Route exposée et montée dans `routes/index.js`. Implémentation du service
> à fournir par le Membre 5 dans `services/imageProcessingService.js`.

---

## Codes d'erreur HTTP utilisés dans tout le projet

| Code | Signification |
|---|---|
| `400` | Requête invalide (champ manquant, format incorrect) |
| `404` | Route inexistante |
| `422` | Requête comprise mais resultat inexploitable (ex: pas de parole détectée) |
| `501` | Fonctionnalité non configurée côté serveur (clé API absente) |
| `502` | Le service IA externe a échoué ou est indisponible |
| `500` | Erreur interne inattendue |
