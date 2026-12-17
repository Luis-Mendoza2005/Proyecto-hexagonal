import { RENTAL_STATUSES, withEffectiveStatus } from '../../domain/rental.js';
import { InvalidInputError } from '../errors.js';
import { ListRentalsUseCase } from '../ports/in/ListRentalsUseCase.js';
import {
  integerInRange,
  oneOf,
  rejectUnknownFields,
  requiredText,
  validDate,
  validUuid,
} from '../validation.js';

export const SORT_FIELDS = ['startsAt', 'customerName', 'duration', 'createdAt'];
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

/**
 * Traduce el estado pedido por el cliente a criterios sobre lo que realmente se guarda.
 * "finished" no existe en la base: es un alquiler activo cuyo fin ya pasó.
 */
function statusCriteria(status, now) {
  if (status === 'active') return { storedStatus: 'active', endsAfter: now };
  if (status === 'finished') return { storedStatus: 'active', endsUntil: now };
  return { storedStatus: 'suspended' };
}

/**
 * NÚCLEO — implementa `ListRentalsUseCase` (CU-02: consultar con filtros, orden y paginación).
 */
export class ListRentalsService extends ListRentalsUseCase {
  /**
   * @param {import('../ports/out/RentalRepositoryPort.js').RentalRepositoryPort} rentals
   * @param {import('../ports/out/ClockPort.js').ClockPort} clock
   */
  constructor(rentals, clock) {
    super();
    this.rentals = rentals;
    this.clock = clock;
  }

  async execute(query = {}) {
    rejectUnknownFields(query, [
      'status',
      'customerName',
      'vehicleId',
      'from',
      'to',
      'sortBy',
      'order',
      'limit',
      'offset',
    ]);
    for (const [field, value] of Object.entries(query)) {
      if (typeof value !== 'string') {
        throw new InvalidInputError(`${field} debe indicarse una sola vez.`);
      }
    }

    const now = this.clock.now();
    const filters = {};
    if (query.status !== undefined) {
      Object.assign(filters, statusCriteria(oneOf(query.status, 'status', RENTAL_STATUSES), now));
    }
    if (query.customerName !== undefined) {
      filters.customerName = requiredText(query.customerName, 'customerName', 160);
    }
    if (query.vehicleId !== undefined) filters.vehicleId = validUuid(query.vehicleId, 'vehicleId');
    if (query.from !== undefined) filters.from = validDate(query.from, 'from');
    if (query.to !== undefined) filters.to = validDate(query.to, 'to');
    if (filters.from && filters.to && filters.from > filters.to) {
      throw new InvalidInputError('from no puede ser posterior a to.');
    }

    const sortBy = query.sortBy === undefined ? 'startsAt' : oneOf(query.sortBy, 'sortBy', SORT_FIELDS);
    const order = query.order === undefined ? 'desc' : oneOf(query.order, 'order', ['asc', 'desc']);
    const limit = query.limit === undefined ? DEFAULT_LIMIT : integerInRange(query.limit, 'limit', 1, MAX_LIMIT);
    const offset = query.offset === undefined ? 0 : integerInRange(query.offset, 'offset', 0, 1_000_000);

    const found = await this.rentals.findMany({ ...filters, sortBy, order, limit, offset });
    const rentals = found.map((rental) => withEffectiveStatus(rental, now));
    return { rentals, meta: { limit, offset, count: rentals.length } };
  }
}
