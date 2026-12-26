BEGIN;
-- Serialize schema migrations across concurrent application and test processes.
SELECT pg_advisory_xact_lock(1937012089, 1);
CREATE TABLE IF NOT EXISTS accounts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 email text NOT NULL UNIQUE CHECK (email=lower(email)),
 password_hash text NOT NULL,
 role text NOT NULL DEFAULT 'student' CHECK(role IN ('student','admin')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash text PRIMARY KEY,
 account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS premium_materials (
 id text PRIMARY KEY,
 title text NOT NULL,
 body text NOT NULL,
 price_npr integer NOT NULL CHECK(price_npr>0),
 published boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS payment_orders (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id uuid NOT NULL REFERENCES accounts(id),
 material_id text NOT NULL REFERENCES premium_materials(id),
 amount_npr integer NOT NULL CHECK(amount_npr>0),
 reference text NOT NULL UNIQUE CHECK(reference ~ '^TEST-[A-Z0-9]{6,40}$'),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
 created_at timestamptz NOT NULL DEFAULT now(),
 reviewed_at timestamptz,
 reviewed_by uuid REFERENCES accounts(id),
 CHECK ((status='pending' AND reviewed_at IS NULL AND reviewed_by IS NULL) OR (status<>'pending' AND reviewed_at IS NOT NULL AND reviewed_by IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS entitlements (
 account_id uuid NOT NULL REFERENCES accounts(id),
 material_id text NOT NULL REFERENCES premium_materials(id),
 order_id uuid NOT NULL UNIQUE REFERENCES payment_orders(id),
 granted_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(account_id,material_id)
);
CREATE INDEX IF NOT EXISTS payment_account_idx ON payment_orders(account_id);
CREATE INDEX IF NOT EXISTS session_expiry_idx ON sessions(expires_at);
CREATE TABLE IF NOT EXISTS recovery_codes (
 token_hash text PRIMARY KEY,
 account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS recovery_account_idx ON recovery_codes(account_id);
CREATE TABLE IF NOT EXISTS material_documents (
 material_id text PRIMARY KEY REFERENCES premium_materials(id) ON DELETE CASCADE,
 filename text NOT NULL CHECK (char_length(filename) BETWEEN 1 AND 200),
 pdf_data bytea NOT NULL CHECK (octet_length(pdf_data) BETWEEN 8 AND 5242880),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sandbox_gateway_orders (
 transaction_uuid text PRIMARY KEY,
 package_id text NOT NULL CHECK(package_id IN ('subject','pyq','semester','annual')),
 amount_npr integer NOT NULL CHECK(amount_npr>0),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','verified')),
 gateway_reference text UNIQUE,
 created_at timestamptz NOT NULL DEFAULT now(),
 verified_at timestamptz,
 CHECK ((status='pending' AND gateway_reference IS NULL AND verified_at IS NULL) OR (status='verified' AND gateway_reference IS NOT NULL AND verified_at IS NOT NULL))
);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS account_id uuid REFERENCES accounts(id);
CREATE INDEX IF NOT EXISTS sandbox_gateway_account_idx ON sandbox_gateway_orders(account_id,created_at);
CREATE TABLE IF NOT EXISTS sandbox_material_catalog (
 material_id text PRIMARY KEY REFERENCES premium_materials(id) ON DELETE CASCADE,
 enabled boolean NOT NULL DEFAULT false
);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS material_id text REFERENCES premium_materials(id);
CREATE TABLE IF NOT EXISTS sandbox_catalog_packages (
 id text PRIMARY KEY CHECK(char_length(id) BETWEEN 1 AND 80 AND id !~ '[^a-z0-9-]'),
 title text NOT NULL CHECK(char_length(title) BETWEEN 1 AND 200),
 kind text NOT NULL CHECK(kind IN ('subject','pyq','semester')),
 price_npr integer NOT NULL CHECK(price_npr BETWEEN 1 AND 1000000),
 enabled boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS sandbox_package_materials (
 package_id text NOT NULL REFERENCES sandbox_catalog_packages(id) ON DELETE CASCADE,
 material_id text NOT NULL REFERENCES premium_materials(id),
 PRIMARY KEY(package_id,material_id)
);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS catalog_package_id text REFERENCES sandbox_catalog_packages(id);
CREATE TABLE IF NOT EXISTS sandbox_order_items (
 transaction_uuid text NOT NULL REFERENCES sandbox_gateway_orders(transaction_uuid) ON DELETE CASCADE,
 material_id text NOT NULL REFERENCES premium_materials(id),
 PRIMARY KEY(transaction_uuid,material_id)
);
ALTER TABLE sandbox_catalog_packages DROP CONSTRAINT IF EXISTS sandbox_catalog_packages_kind_check;
ALTER TABLE sandbox_catalog_packages ADD CONSTRAINT sandbox_catalog_packages_kind_check CHECK(kind IN ('subject','pyq','semester','annual'));
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS access_duration_days integer CHECK(access_duration_days BETWEEN 1 AND 366);
CREATE TABLE IF NOT EXISTS staff_slots (
 slot integer PRIMARY KEY CHECK(slot BETWEEN 1 AND 5),
 account_id uuid NOT NULL UNIQUE REFERENCES accounts(id) ON DELETE CASCADE,
 assigned_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS staff_note_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id uuid NOT NULL REFERENCES accounts(id),
 title text NOT NULL CHECK(char_length(title) BETWEEN 1 AND 200),
 body text NOT NULL CHECK(char_length(body) BETWEEN 1 AND 200000),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','accepted','rejected')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS staff_submission_documents (
 submission_id uuid PRIMARY KEY REFERENCES staff_note_submissions(id) ON DELETE CASCADE,
 pdf_data bytea NOT NULL CHECK(octet_length(pdf_data) BETWEEN 8 AND 5242880)
);
CREATE TABLE IF NOT EXISTS owner_activity_log (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 actor_id uuid REFERENCES accounts(id) ON DELETE SET NULL,
 action text NOT NULL CHECK (char_length(action) BETWEEN 1 AND 80),
 target text NOT NULL CHECK (char_length(target) BETWEEN 1 AND 200),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS owner_activity_log_recent ON owner_activity_log(created_at DESC);
CREATE TABLE IF NOT EXISTS sandbox_free_grants (
 account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
 material_id text NOT NULL REFERENCES premium_materials(id) ON DELETE CASCADE,
 granted_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(account_id,material_id)
);
ALTER TABLE sandbox_material_catalog ADD COLUMN IF NOT EXISTS discount_percent integer NOT NULL DEFAULT 0 CHECK(discount_percent BETWEEN 0 AND 90);
ALTER TABLE sandbox_catalog_packages ADD COLUMN IF NOT EXISTS discount_percent integer NOT NULL DEFAULT 0 CHECK(discount_percent BETWEEN 0 AND 90);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS original_amount_npr integer CHECK(original_amount_npr>0);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS discount_percent integer NOT NULL DEFAULT 0 CHECK(discount_percent BETWEEN 0 AND 90);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS full_refunded_at timestamptz;
CREATE TABLE IF NOT EXISTS sandbox_coupons (
 code text PRIMARY KEY CHECK(code ~ '^[A-Z0-9-]{3,32}$'),
 discount_percent integer NOT NULL CHECK(discount_percent BETWEEN 1 AND 90),
 enabled boolean NOT NULL DEFAULT false,
 expires_at timestamptz NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS coupon_code text REFERENCES sandbox_coupons(code);
ALTER TABLE sandbox_gateway_orders ADD COLUMN IF NOT EXISTS refund_checked_at timestamptz;
CREATE INDEX IF NOT EXISTS sandbox_refund_queue_idx ON sandbox_gateway_orders (refund_checked_at ASC NULLS FIRST, verified_at) WHERE status='verified' AND full_refunded_at IS NULL;
CREATE TABLE IF NOT EXISTS manual_test_cart (
 account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
 material_id text NOT NULL REFERENCES premium_materials(id) ON DELETE CASCADE,
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(account_id,material_id)
);
CREATE TABLE IF NOT EXISTS manual_qr_test_orders (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id uuid NOT NULL REFERENCES accounts(id),
 amount_npr bigint NOT NULL CHECK(amount_npr>0),
 reference text UNIQUE NOT NULL CHECK(reference ~ '^TEST-[A-Z0-9]{6,40}$'),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
 created_at timestamptz NOT NULL DEFAULT now(),
 reviewed_at timestamptz,
 reviewed_by uuid REFERENCES accounts(id),
 CHECK ((status='pending' AND reviewed_at IS NULL AND reviewed_by IS NULL) OR (status<>'pending' AND reviewed_at IS NOT NULL AND reviewed_by IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS manual_qr_test_items (
 order_id uuid NOT NULL REFERENCES manual_qr_test_orders(id) ON DELETE CASCADE,
 material_id text NOT NULL REFERENCES premium_materials(id),
 title text NOT NULL,
 price_npr integer NOT NULL CHECK(price_npr>0),
 PRIMARY KEY(order_id,material_id)
);
CREATE TABLE IF NOT EXISTS manual_qr_test_settings (id integer PRIMARY KEY CHECK(id=1), recipient text NOT NULL, instructions text NOT NULL, expiry_minutes integer NOT NULL CHECK(expiry_minutes BETWEEN 5 AND 1440), evidence_required boolean NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE manual_qr_test_orders ADD COLUMN IF NOT EXISTS expires_at timestamptz;
CREATE TABLE IF NOT EXISTS manual_qr_test_image (id integer PRIMARY KEY CHECK(id=1), image_data bytea NOT NULL CHECK(octet_length(image_data)<=2097152), updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS manual_qr_test_evidence (order_id uuid PRIMARY KEY REFERENCES manual_qr_test_orders(id) ON DELETE CASCADE, image_data bytea NOT NULL CHECK(octet_length(image_data)<=2097152), created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS commercial_transactions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), account_id uuid NOT NULL REFERENCES accounts(id),
 reference text NOT NULL UNIQUE, amount_npr bigint NOT NULL CHECK(amount_npr>0),
 status text NOT NULL CHECK(status IN ('settled','refunded')), settled_at timestamptz NOT NULL,
 refunded_at timestamptz, CHECK((status='refunded')=(refunded_at IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS commercial_transaction_items (
 transaction_id uuid NOT NULL REFERENCES commercial_transactions(id), material_id text NOT NULL REFERENCES premium_materials(id),
 title text NOT NULL, price_npr bigint NOT NULL CHECK(price_npr>0), PRIMARY KEY(transaction_id,material_id)
);
CREATE TABLE IF NOT EXISTS commercial_entitlements (
 transaction_id uuid NOT NULL, material_id text NOT NULL, granted_at timestamptz NOT NULL DEFAULT now(), revoked_at timestamptz,
 PRIMARY KEY(transaction_id,material_id), FOREIGN KEY(transaction_id,material_id) REFERENCES commercial_transaction_items(transaction_id,material_id)
);
ALTER TABLE manual_qr_test_orders ADD COLUMN IF NOT EXISTS evidence_required boolean;
CREATE TABLE IF NOT EXISTS manual_commercial_orders (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id uuid NOT NULL REFERENCES accounts(id),
 reference text NOT NULL UNIQUE CHECK(char_length(reference) BETWEEN 6 AND 100),
 amount_npr bigint NOT NULL CHECK(amount_npr>0),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
 created_at timestamptz NOT NULL DEFAULT now(),
 reviewed_at timestamptz,
 reviewed_by uuid REFERENCES accounts(id),
 transaction_id uuid UNIQUE REFERENCES commercial_transactions(id),
 CHECK ((status='pending')=(reviewed_at IS NULL AND reviewed_by IS NULL)),
 CHECK (status='pending' OR (reviewed_at IS NOT NULL AND reviewed_by IS NOT NULL)),
 CHECK ((status='approved')=(transaction_id IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS manual_commercial_items (
 order_id uuid NOT NULL REFERENCES manual_commercial_orders(id) ON DELETE CASCADE,
 material_id text NOT NULL REFERENCES premium_materials(id),
 title text NOT NULL,
 price_npr bigint NOT NULL CHECK(price_npr>0),
 PRIMARY KEY(order_id,material_id)
);
CREATE TABLE IF NOT EXISTS manual_commercial_evidence (
 order_id uuid PRIMARY KEY REFERENCES manual_commercial_orders(id) ON DELETE CASCADE,
 image_data bytea NOT NULL CHECK(octet_length(image_data) BETWEEN 1 AND 2097152),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS manual_commercial_account_idx ON manual_commercial_orders(account_id,created_at DESC);
CREATE TABLE IF NOT EXISTS manual_commercial_qr (id integer PRIMARY KEY CHECK(id=1), image_data bytea NOT NULL CHECK(octet_length(image_data) BETWEEN 1 AND 2097152), updated_at timestamptz NOT NULL DEFAULT now());
COMMIT;
