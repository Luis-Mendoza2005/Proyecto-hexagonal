import { RentalHttpController } from '../adapters/in/http/RentalHttpController.js';
import { VehicleHttpController } from '../adapters/in/http/VehicleHttpController.js';
import { createHttpApp } from '../adapters/in/http/httpApp.js';
import { PostgresRentalRepository } from '../adapters/out/persistence/PostgresRentalRepository.js';
import { PostgresVehicleRepository } from '../adapters/out/persistence/PostgresVehicleRepository.js';
import { SystemClock } from '../adapters/out/time/SystemClock.js';
import { GetRentalService } from '../application/usecases/GetRentalService.js';
import { ListRentalsService } from '../application/usecases/ListRentalsService.js';
import { ListVehiclesService } from '../application/usecases/ListVehiclesService.js';
import { RegisterRentalService } from '../application/usecases/RegisterRentalService.js';
import { RegisterVehicleService } from '../application/usecases/RegisterVehicleService.js';
import { SuspendRentalService } from '../application/usecases/SuspendRentalService.js';

/**
 * BOOTSTRAP — raíz de composición: el único lugar que conoce todas las piezas.
 * Crea los adaptadores de salida, se los entrega a los casos de uso (núcleo) y estos
 * a los adaptadores de entrada. No contiene lógica de negocio.
 */
export function createApp({ pool, clock = new SystemClock() }) {
  // Adaptadores de salida (implementan los puertos de salida)
  const rentals = new PostgresRentalRepository(pool);
  const vehicles = new PostgresVehicleRepository(pool);

  // Núcleo: casos de uso (implementan los puertos de entrada)
  const registerRental = new RegisterRentalService(rentals, vehicles, clock);
  const listRentals = new ListRentalsService(rentals, clock);
  const getRental = new GetRentalService(rentals, clock);
  const suspendRental = new SuspendRentalService(rentals, clock);
  const registerVehicle = new RegisterVehicleService(vehicles, clock);
  const listVehicles = new ListVehiclesService(vehicles);

  // Adaptadores de entrada (usan los puertos de entrada)
  const rentalController = new RentalHttpController(registerRental, listRentals, getRental, suspendRental);
  const vehicleController = new VehicleHttpController(registerVehicle, listVehicles);

  return createHttpApp({ rentalController, vehicleController });
}
