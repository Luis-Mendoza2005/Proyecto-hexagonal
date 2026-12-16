import { VEHICLE_STATUSES } from '../../domain/vehicle.js';
import { InvalidInputError } from '../errors.js';
import { ListVehiclesUseCase } from '../ports/in/ListVehiclesUseCase.js';
import { oneOf, rejectUnknownFields } from '../validation.js';

/** NÚCLEO — implementa `ListVehiclesUseCase` (consultar vehículos). */
export class ListVehiclesService extends ListVehiclesUseCase {
  /** @param {import('../ports/out/VehicleRepositoryPort.js').VehicleRepositoryPort} vehicles */
  constructor(vehicles) {
    super();
    this.vehicles = vehicles;
  }

  async execute(query = {}) {
    rejectUnknownFields(query, ['status']);
    let status;
    if (query.status !== undefined) {
      if (typeof query.status !== 'string') {
        throw new InvalidInputError('status debe indicarse una sola vez.');
      }
      status = oneOf(query.status, 'status', VEHICLE_STATUSES);
    }
    return this.vehicles.findAll({ status });
  }
}
