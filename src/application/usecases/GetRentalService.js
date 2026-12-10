import { withEffectiveStatus } from '../../domain/rental.js';
import { ResourceNotFoundError } from '../errors.js';
import { GetRentalUseCase } from '../ports/in/GetRentalUseCase.js';
import { validUuid } from '../validation.js';

/**
 * NÚCLEO — implementa el puerto de entrada `GetRentalUseCase` (CU-02, consultar por id).
 *
 * Solo depende de puertos y del dominio: no importa Express, `pg` ni ningún adaptador.
 * Recibe sus dependencias por el constructor (las conecta `bootstrap/app.js`).
 */
export class GetRentalService extends GetRentalUseCase {
  /**
   * @param {import('../ports/out/RentalRepositoryPort.js').RentalRepositoryPort} rentals
   * @param {import('../ports/out/ClockPort.js').ClockPort} clock
   */
  constructor(rentals, clock) {
    super();
    this.rentals = rentals;
    this.clock = clock;
  }

  async execute(id) {
    const rentalId = validUuid(id, 'id');
    const rental = await this.rentals.findById(rentalId);
    if (rental === null) {
      throw new ResourceNotFoundError('El alquiler indicado no existe.');
    }
    return withEffectiveStatus(rental, this.clock.now());
  }
}
