import { RentalRepositoryPort } from '../../../application/ports/out/RentalRepositoryPort.js';

const SELECT_RENTAL = `
  SELECT r.id, r.customer_name, r.customer_id_number, r.customer_phone,
         r.identity_document_ref, r.driver_license_ref, r.signed_contract_ref,
         r.starts_at, r.ends_at, r.status,
         r.suspension_reason, r.suspended_at, r.created_at,
         v.id AS vehicle_id, v.plate AS vehicle_plate,
         v.brand AS vehicle_brand, v.model AS vehicle_model
  FROM rentals r
  JOIN vehicles v ON v.id = r.vehicle_id`;

/**
 * ADAPTADOR DE SALIDA — implementa `RentalRepositoryPort` con PostgreSQL.
 * Es el único lugar que conoce SQL y la librería `pg`. Solo guarda y lee datos:
 * no decide reglas de negocio.
 */
export class PostgresRentalRepository extends RentalRepositoryPort {
  /** @param {import('pg').Pool} pool */
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async findById(id) {
    const result = await this.pool.query(`${SELECT_RENTAL} WHERE r.id = $1`, [id]);
    return result.rows.length === 0 ? null : this.toRental(result.rows[0]);
  }

  /** Convierte una fila de la base (snake_case) en el modelo del dominio. */
  toRental(row) {
    return {
      id: row.id,
      customerName: row.customer_name,
      customerIdNumber: row.customer_id_number,
      customerPhone: row.customer_phone,
      vehicle: {
        id: row.vehicle_id,
        plate: row.vehicle_plate,
        brand: row.vehicle_brand,
        model: row.vehicle_model,
      },
      documents: {
        identityDocument: row.identity_document_ref,
        driverLicense: row.driver_license_ref,
        signedContract: row.signed_contract_ref,
      },
      startsAt: row.starts_at,
      endsAt: row.ends_at,
      status: row.status,
      suspensionReason: row.suspension_reason,
      suspendedAt: row.suspended_at,
      createdAt: row.created_at,
    };
  }
}
