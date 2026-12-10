-- Datos de ejemplo (ficticios) para probar los flujos manualmente.
INSERT INTO vehicles (id, plate, brand, model, year) VALUES
  ('11111111-1111-4111-8111-111111111111', 'PBA-1234', 'Chevrolet', 'Spark GT', 2021),
  ('22222222-2222-4222-8222-222222222222', 'PCD-5678', 'Kia', 'Rio', 2022),
  ('33333333-3333-4333-8333-333333333333', 'GSA-9012', 'Toyota', 'Hilux', 2020)
ON CONFLICT (id) DO NOTHING;
