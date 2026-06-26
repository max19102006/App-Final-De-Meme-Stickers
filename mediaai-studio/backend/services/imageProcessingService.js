// services/imageProcessingService.js
// Membre 5 — Filtres, Effets Visuels & Traitement d'image
//
// ⚠️ FICHIER SQUELETTE — à compléter par le Membre 5.
//
// Suggestion d'implémentation avec la librairie `sharp` (déjà très
// performante en Node.js pour ce genre de traitement) :
//
//   npm install sharp
//
// const sharp = require('sharp');
// const { uploadToCloudinary } = require('../config/cloudinary');
//
// async function applyFilter(imagePath, filterName) {
//   let pipeline = sharp(imagePath);
//
//   switch (filterName) {
//     case 'grayscale':
//       pipeline = pipeline.grayscale();
//       break;
//     case 'sepia':
//       pipeline = pipeline.tint({ r: 112, g: 66, b: 20 });
//       break;
//     case 'blur':
//       pipeline = pipeline.blur(8);
//       break;
//     // ... ajouter au moins 8 filtres au total (voir cahier des charges)
//     default:
//       throw new Error(`Filtre inconnu : ${filterName}`);
//   }
//
//   const outputPath = `${imagePath}.filtered.png`;
//   await pipeline.toFile(outputPath);
//
//   const upload = await uploadToCloudinary(outputPath, { folder: 'mediaai-studio/filters' });
//   return { resultUrl: upload.url };
// }
//
// module.exports = { applyFilter };

// TODO Membre 5 : implémenter applyFilter() — voir suggestion ci-dessus.
// Pensez à gérer aussi les GIFs animés (appliquer le filtre frame par frame).

module.exports = {};
