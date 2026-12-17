import { withEffectiveStatus } from '../../domain/rental.js';
import { ConflictError, ResourceNotFoundError } from '../errors.js';
import { SuspendRentalUseCase } from '../ports/in/SuspendRentalUseCase.js';
import { assertPlainObject, rejectUnknownFields, requiredText, validUuid } from '../validation.js';

/**
 * NÚCLEO — implementa `SuspendRentalUseCase` (CU-03: suspender un alquiler).
 * Regla alterna: si el alquiler ya finalizó no puede suspenderse (se informa con un conflicto).
 */
export class SuspendRentalService extends SuspendRentalUseCase {
  /**
   * @param {import('../ports/out/RentalRepositoryPort.js').RentalRepositoryPort} rentals
   * @param {import('../ports/out/ClockPort.js').ClockPort} clock
   */
  constructor(rentals, clock) {
    super();
    this.rentals = rentals;
    this.clock = clock;
  }

  async execute(id, input) {
    const rentalId = validUuid(id, 'id');
    assertPlainObject(input);
    rejectUnknownFields(input, ['reason']);
    const reason = requiredText(input.reason, 'reason', 500);

    const now = this.clock.now();
    const stored = await this.rentals.findById(rentalId);
    if (stored === null) {
      throw new ResourceNotFoundError('El alquiler indicado no existe.');
    }
    const rental = withEffectiveStatus(stored, now);
    if (rental.status === 'finished') {
      throw new ConflictError('El alquiler ya finalizó y no puede suspenderse.');
    }
    if (rental.status === 'suspended') {
      throw new ConflictError('El alquiler ya está suspendido.');
    }

    const suspended = await this.rentals.markSuspended(rentalId, reason, now);
    if (suspended === null) {
      // Otra solicitud suspendió el alquiler entre la lectura y la escritura.
      throw new ConflictError('El alquiler cambió de estado y ya no puede suspenderse.');
    }
    return withEffectiveStatus(suspended, now);
  }
}
