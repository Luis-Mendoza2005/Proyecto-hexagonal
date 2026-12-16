/**
 * PUERTO DE SALIDA — lo que el núcleo necesita del exterior para guardar y leer vehículos.
 */
export class VehicleRepositoryPort {
  /**
   * @param {{ id: string, plate: string, brand: string, model: string, year: number, status: string }} vehicle
   * @returns {Promise<import('../../../domain/vehicle.js').Vehicle | null>}
   *          El vehículo creado, o `null` si la placa ya existe.
   */
  async create(vehicle) {
    throw new Error('VehicleRepositoryPort.create no implementado');
  }

  /**
   * @param {string} id
   * @returns {Promise<import('../../../domain/vehicle.js').Vehicle | null>}
   */
  async findById(id) {
    throw new Error('VehicleRepositoryPort.findById no implementado');
  }

  /**
   * @param {{ status?: string }} [filters]
   * @returns {Promise<import('../../../domain/vehicle.js').Vehicle[]>}  Ordenados por placa.
   */
  async findAll(filters) {
    throw new Error('VehicleRepositoryPort.findAll no implementado');
  }
}
