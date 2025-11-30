-- Add escrow_contract_id and contract_accepted columns to applications table
ALTER TABLE applications ADD COLUMN IF NOT EXISTS escrow_contract_id UUID;
ALTER TABLE applications ADD COLUMN IF NOT EXISTS contract_accepted BOOLEAN DEFAULT FALSE;
ALTER TABLE applications ADD COLUMN IF NOT EXISTS contract_accepted_at TIMESTAMP;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Companies can update applications" ON applications;
DROP POLICY IF EXISTS "Candidates can update their own applications" ON applications;
DROP POLICY IF EXISTS "Companies can view their payments" ON payments;
DROP POLICY IF EXISTS "Candidates can view their payments" ON payments;
DROP POLICY IF EXISTS "Anyone can create payments" ON payments;
DROP POLICY IF EXISTS "Companies can update their payments" ON payments;
DROP POLICY IF EXISTS "Companies can view their escrow" ON escrow;
DROP POLICY IF EXISTS "Candidates can view their escrow" ON escrow;
DROP POLICY IF EXISTS "Anyone can create escrow" ON escrow;
DROP POLICY IF EXISTS "Companies can update their escrow" ON escrow;
DROP POLICY IF EXISTS "Candidates can update their escrow" ON escrow;

-- Add UPDATE policy for applications table
CREATE POLICY "Companies can update applications" ON applications
  FOR UPDATE USING (auth.uid()::text IN (
    SELECT company_id::text FROM jobs WHERE jobs.id = applications.job_id
  ));

CREATE POLICY "Candidates can update their own applications" ON applications
  FOR UPDATE USING (auth.uid()::text = candidate_id::text);

-- Add RLS policies for payments table
CREATE POLICY "Companies can view their payments" ON payments
  FOR SELECT USING (auth.uid()::text = company_id::text);

CREATE POLICY "Candidates can view their payments" ON payments
  FOR SELECT USING (auth.uid()::text = candidate_id::text);

CREATE POLICY "Anyone can create payments" ON payments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Companies can update their payments" ON payments
  FOR UPDATE USING (auth.uid()::text = company_id::text);

-- Add RLS policies for escrow table
CREATE POLICY "Companies can view their escrow" ON escrow
  FOR SELECT USING (auth.uid()::text = company_id::text);

CREATE POLICY "Candidates can view their escrow" ON escrow
  FOR SELECT USING (auth.uid()::text = candidate_id::text);

CREATE POLICY "Anyone can create escrow" ON escrow
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Companies can update their escrow" ON escrow
  FOR UPDATE USING (auth.uid()::text = company_id::text);

CREATE POLICY "Candidates can update their escrow" ON escrow
  FOR UPDATE USING (auth.uid()::text = candidate_id::text);
