/*
# Create grant_eligibility_checks table

1. New Tables
- `grant_eligibility_checks` — stores submissions from the "Check for other eligible grants" form on the NERSI site.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — the visitor's name as entered in the form
  - `phone_number` (text, not null) — the visitor's phone number for follow-up
  - `created_at` (timestamptz, default now()) — when the form was submitted

2. Modified Tables
- None.

3. Security
- Enable Row Level Security on `grant_eligibility_checks`.
- The app has no sign-in, so all visitors act as the `anon` role.
- Grant INSERT and SELECT on only the needed columns to `anon` and `authenticated`.
- Policies:
  - INSERT: anyone (anon or authenticated) may submit their own name and phone number.
  - SELECT: intentionally restricted — no public read policy, so visitors cannot view other people's submissions. Programme administrators read submissions through the service role (admin), which bypasses RLS.
- No UPDATE or DELETE policies: submissions are immutable once made.

4. Notes
- Phone numbers are personal data; keeping them unreadable publicly is deliberate.
- No user_id column: this form is open to the public without accounts.
*/

CREATE TABLE IF NOT EXISTS grant_eligibility_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone_number text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE grant_eligibility_checks ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, phone_number) ON grant_eligibility_checks TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a grant check" ON grant_eligibility_checks;
CREATE POLICY "Anyone can submit a grant check"
ON grant_eligibility_checks FOR INSERT
TO anon, authenticated
WITH CHECK (true);
