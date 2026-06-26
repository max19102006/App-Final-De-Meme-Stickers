// server.js
// Point d'entrée du serveur — démarre l'écoute HTTP.
//
// ⚠️ MEMBRE 4 : squelette de départ. À enrichir si besoin (gestion
// gracieuse de l'arrêt du process, logs de démarrage plus détaillés, etc.)

const app = require('./app');
const env = require('./config/env');

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`✅ MediaAI Studio API démarrée sur http://localhost:${PORT}`);
  console.log(`   Health check : http://localhost:${PORT}/health`);
});
