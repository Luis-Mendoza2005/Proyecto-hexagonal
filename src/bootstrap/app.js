import { RentalHttpController } from '../adapters/in/http/RentalHttpController.js';
import { createHttpApp } from '../adapters/in/http/httpApp.js';
import { PostgresRentalRepository } from '../adapters/out/persistence/PostgresRentalRepository.js';
import { SystemClock } from '../adapters/out/time/SystemClock.js';
import { GetRentalService } from '../application/usecases/GetRentalService.js';

/**
 * BOOTSTRAP — raíz de composición: el único lugar que conoce todas las piezas.
 * Crea los adaptadores de salida, se los entrega al caso de uso (núcleo) y este
 * al adaptador de entrada. No contiene lógica de negocio.
 */
export function createApp({ pool, clock = new SystemClock() }) {
  // Adaptadores de salida (implementan los puertos de salida)
  const rentals = new PostgresRentalRepository(pool);

  // Núcleo: caso de uso (implementa el puerto de entrada)
  const getRental = new GetRentalService(rentals, clock);

  // Adaptador de entrada (usa el puerto de entrada)
  const rentalController = new RentalHttpController(getRental);

  return createHttpApp({ rentalController });
}
