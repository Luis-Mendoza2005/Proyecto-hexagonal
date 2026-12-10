-- Alquileres de ejemplo (ficticios) para poder probar GET /api/rentals/{id}.
-- Las fechas son relativas a NOW() para que cada alquiler conserve su estado al demostrar:
--   aaaa… vigente · bbbb… finalizado (fin pasado; "finished" se calcula, no se guarda) · cccc… suspendido
INSERT INTO rentals (id, vehicle_id, customer_name, customer_id_number, customer_phone,
                     identity_document_ref, driver_license_ref, signed_contract_ref,
                     starts_at, ends_at, status, suspension_reason, suspended_at)
VALUES
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111',
   'Luis Mendoza', '0912345678', '+593991234567',
   'docs/luis-cedula.pdf', 'docs/luis-licencia.pdf', 'docs/contrato-0001.pdf',
   NOW() - INTERVAL '1 day', NOW() + INTERVAL '2 days', 'active', NULL, NULL),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', '22222222-2222-4222-8222-222222222222',
   'Carlos Mendoza', '1304567890', '+593981112233',
   'docs/carlos-cedula.pdf', 'docs/carlos-licencia.pdf', 'docs/contrato-0002.pdf',
   NOW() - INTERVAL '10 days', NOW() - INTERVAL '7 days', 'active', NULL, NULL),
  ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', '33333333-3333-4333-8333-333333333333',
   'María López', '1712345678', '+593975556677',
   'docs/maria-cedula.pdf', 'docs/maria-licencia.pdf', 'docs/contrato-0003.pdf',
   NOW() - INTERVAL '3 days', NOW() + INTERVAL '4 days', 'suspended',
   'Avería del vehículo', NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

-- El vehículo del alquiler vigente figura como alquilado.
UPDATE vehicles SET status = 'rented' WHERE id = '11111111-1111-4111-8111-111111111111';
