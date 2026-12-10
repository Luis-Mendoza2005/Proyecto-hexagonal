-- Vehículos del emprendimiento (supuesto inicial: máximo ~5 autos).
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY,
  plate VARCHAR(10) NOT NULL UNIQUE,
  brand VARCHAR(80) NOT NULL,
  model VARCHAR(80) NOT NULL,
  year SMALLINT NOT NULL CHECK (year BETWEEN 1990 AND 2100),
  status VARCHAR(20) NOT NULL DEFAULT 'available'
    CHECK (status IN ('available', 'rented', 'maintenance')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Alquileres. Los documentos se guardan como referencia al archivo escaneado (R-03).
-- El estado "finished" no se almacena: se deriva cuando un alquiler activo supera ends_at.
CREATE TABLE IF NOT EXISTS rentals (
  id UUID PRIMARY KEY,
  vehicle_id UUID NOT NULL REFERENCES vehicles (id),
  customer_name VARCHAR(160) NOT NULL,
  customer_id_number VARCHAR(20) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  identity_document_ref VARCHAR(255) NOT NULL,
  driver_license_ref VARCHAR(255) NOT NULL,
  signed_contract_ref VARCHAR(255) NOT NULL,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'suspended')),
  suspension_reason VARCHAR(500),
  suspended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT rentals_valid_time CHECK (ends_at > starts_at),
  CONSTRAINT rentals_suspension_data CHECK (
    (status = 'suspended' AND suspension_reason IS NOT NULL AND suspended_at IS NOT NULL)
    OR (status = 'active' AND suspension_reason IS NULL AND suspended_at IS NULL)
  )
);

-- Índices para las consultas históricas (QA-01).
CREATE INDEX IF NOT EXISTS rentals_starts_at_idx ON rentals (starts_at);
CREATE INDEX IF NOT EXISTS rentals_status_idx ON rentals (status);
CREATE INDEX IF NOT EXISTS rentals_vehicle_id_idx ON rentals (vehicle_id);
