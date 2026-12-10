import express from 'express';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRoutes } from './routes.js';

/** Construye la aplicación Express (lado HTTP). Recibe el controlador ya conectado. */
export function createHttpApp({ rentalController }) {
  const app = express();

  app.get('/health', (_request, response) => response.status(200).json({ status: 'ok' }));
  app.get('/openapi.yaml', (_request, response, next) => {
    try {
      const document = readFileSync(resolve(process.cwd(), 'docs', 'openapi.yaml'), 'utf8');
      response.type('application/yaml').send(document);
    } catch (error) {
      next(error);
    }
  });
  app.use('/api', createRoutes({ rentalController }));

  app.use((_request, response) => response.status(404).json({ error: 'Ruta no encontrada.' }));

  app.use((error, _request, response, _next) => {
    console.error('Error no controlado en la solicitud:', error);
    response.status(500).json({ error: 'Ocurrió un error interno.' });
  });

  return app;
}
