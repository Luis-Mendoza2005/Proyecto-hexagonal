import express from 'express';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRoutes } from './routes.js';

/** Construye la aplicación Express (lado HTTP). Recibe los controladores ya conectados. */
export function createHttpApp({ rentalController, vehicleController }) {
  const app = express();

  app.use(express.json());
  app.get('/health', (_request, response) => response.status(200).json({ status: 'ok' }));
  app.get('/openapi.yaml', (_request, response, next) => {
    try {
      const document = readFileSync(resolve(process.cwd(), 'docs', 'openapi.yaml'), 'utf8');
      response.type('application/yaml').send(document);
    } catch (error) {
      next(error);
    }
  });
  app.use('/api', createRoutes({ rentalController, vehicleController }));

  app.use((_request, response) => response.status(404).json({ error: 'Ruta no encontrada.' }));

  app.use((error, _request, response, _next) => {
    if (error?.type === 'entity.parse.failed') {
      response.status(400).json({ error: 'El cuerpo de la solicitud no es un JSON válido.' });
      return;
    }
    console.error('Error no controlado en la solicitud:', error);
    response.status(500).json({ error: 'Ocurrió un error interno.' });
  });

  return app;
}
