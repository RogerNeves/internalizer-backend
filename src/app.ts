import express from 'express';
import type { ErrorRequestHandler } from 'express';
import { usersRouter } from './modules/users/users.routes';
import { AppError, NotFoundError } from './shared/errors';

export function buildApp() {
  const app = express();

  app.use(express.json());

  // Health check
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Feature modules
  app.use('/api/v1/users', usersRouter);

  // Unknown routes
  app.use((_req, _res, next) => {
    next(new NotFoundError('Route not found'));
  });

  // Central error handler (must have 4 params and come last)
  const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
    if (err instanceof AppError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }

    // Malformed JSON bodies and similar client errors
    if (err.status && err.status >= 400 && err.status < 500) {
      res.status(err.status).json({ error: err.message });
      return;
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  };
  app.use(errorHandler);

  return app;
}