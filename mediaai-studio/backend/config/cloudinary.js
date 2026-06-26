// config/cloudinary.js
// Configuration centralisée du SDK Cloudinary.
// Membre 4 — Backend Core (squelette fourni)
//
// Tous les services qui uploadent un média (image, gif, audio)
// importent ce module plutôt que de configurer Cloudinary eux-mêmes.

const cloudinary = require('cloudinary').v2;
const env = require('./env');

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Upload un fichier local (chemin disque) vers Cloudinary.
 * @param {string} filePath - chemin local du fichier (ex: req.file.path via Multer)
 * @param {{ folder?: string, resourceType?: 'image'|'video'|'raw'|'auto' }} options
 * @returns {Promise<{ url: string, publicId: string }>}
 */
async function uploadToCloudinary(filePath, options = {}) {
  const { folder = 'mediaai-studio', resourceType = 'auto' } = options;

  const result = await cloudinary.uploader.upload(filePath, {
    folder,
    resource_type: resourceType,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

module.exports = { cloudinary, uploadToCloudinary };
