// app.js
// Configuration de l'application Express (middlewares globaux + routes).
//
// ⚠️ MEMBRE 4 : ce fichier est un SQUELETTE DE DÉPART fourni pour débloquer
// les autres membres. À toi de l'enrichir : logs, sécurité (helmet),
// rate limiting, etc. Le montage des routes ci-dessous doit être conservé
// ou adapté, car les Membres 1, 2 et 5 y branchent leurs routes.

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const routes = require('./routes/index');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();

// ── Middlewares globaux ─────────────────────────────────────────────────────
app.use(cors()); // TODO Membre 4 : restreindre l'origine en production
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// ── Route de santé (vérifier que le serveur tourne) ─────────────────────────
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'MediaAI Studio API opérationnelle.' });
});

// ── Toutes les routes API sont montées sous /api ────────────────────────────
app.use('/api', routes);

// ── Gestion des erreurs (TOUJOURS en dernier) ───────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
