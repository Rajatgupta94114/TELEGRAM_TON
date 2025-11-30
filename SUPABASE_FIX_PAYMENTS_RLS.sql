-- Disable RLS for payments table temporarily (for development)
-- This allows payments to be recorded without authentication
ALTER TABLE payments DISABLE ROW LEVEL SECURITY;

-- Or if you want to keep RLS, use this simpler policy:
-- DROP POLICY IF EXISTS "Anyone can create payments" ON payments;
-- CREATE POLICY "Anyone can create payments" ON payments
--   FOR INSERT WITH CHECK (true);

-- Same for escrow
ALTER TABLE escrow DISABLE ROW LEVEL SECURITY;

-- And applications
ALTER TABLE applications DISABLE ROW LEVEL SECURITY;
