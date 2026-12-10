import { Router } from 'express';

export function createRoutes({ rentalController }) {
  const router = Router();

  router.get('/rentals/:id', rentalController.get);

  return router;
}
