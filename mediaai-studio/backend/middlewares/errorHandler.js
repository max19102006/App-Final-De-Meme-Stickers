// middlewares/errorHandler.js
// Middleware global de gestion d'erreurs.
// Membre 4 — Backend Core (squelette fourni)
//
// Tous les services lèvent des erreurs avec `throw new ApiError(...)`.
// Ce middleware les attrape et renvoie une réponse JSON homogène
// pour que l'app mobile puisse afficher des messages clairs.

/**
 * Classe d'erreur métier — à utiliser dans les services/routes
 * au lieu d'un Error générique.
 *
 * Exemple :
 *   throw new ApiError(400, 'Le champ "text" est requis.');
 */
class ApiError extends Error {
  constructor(statusCode, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

/**
 * Middleware 404 — appelé quand aucune route ne correspond.
 * À monter juste après toutes les routes dans app.js.
 */
function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route introuvable : ${req.method} ${req.originalUrl}`));
}

/**
 * Middleware global d'erreurs — DOIT être le dernier middleware monté.
 */
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const isServerError = statusCode >= 500;

  if (isServerError) {
    console.error('[ERREUR SERVEUR]', err);
  } else {
    console.warn('[ERREUR CLIENT]', err.message);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Erreur interne du serveur.',
      ...(err.details ? { details: err.details } : {}),
      ...(process.env.NODE_ENV === 'development' && isServerError
        ? { stack: err.stack }
        : {}),
    },
  });
}

module.exports = { ApiError, notFoundHandler, errorHandler };
