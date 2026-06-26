// middlewares/upload.js
// Middleware Multer pour la réception des fichiers depuis l'app mobile.
// Membre 4 — Backend Core (squelette fourni)
//
// Utilisé par toutes les routes qui reçoivent une image, un GIF ou un audio
// en multipart/form-data depuis React Native.

const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { ApiError } = require('./errorHandler');
const env = require('../config/env');

const TMP_DIR = path.join(__dirname, '..', 'uploads', 'tmp');

// S'assurer que le dossier temporaire existe
if (!fs.existsSync(TMP_DIR)) {
  fs.mkdirSync(TMP_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, TMP_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${ext}`);
  },
});

const ALLOWED_MIME = [
  // Images
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
  // Audio
  'audio/mpeg', 'audio/wav', 'audio/m4a', 'audio/x-m4a', 'audio/mp4', 'audio/webm',
];

function fileFilter(req, file, cb) {
  if (!ALLOWED_MIME.includes(file.mimetype)) {
    return cb(new ApiError(400, `Type de fichier non supporté : ${file.mimetype}`));
  }
  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: env.MAX_UPLOAD_SIZE_MB * 1024 * 1024 },
});

/**
 * Supprime un fichier temporaire après traitement (à appeler dans un
 * bloc finally après l'upload vers Cloudinary, pour ne pas saturer le disque).
 */
function cleanupTmpFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) console.warn('[upload] Impossible de nettoyer le fichier temporaire :', filePath);
  });
}

module.exports = { upload, cleanupTmpFile };
