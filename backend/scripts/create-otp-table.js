const { pool } = require('../src/db');

pool.query(`
  CREATE TABLE IF NOT EXISTS pending_registrations (
    email         text PRIMARY KEY,
    name          text NOT NULL,
    phone         text NOT NULL,
    password_hash text NOT NULL,
    otp_hash      text NOT NULL,
    expires_at    timestamptz NOT NULL,
    attempts      int NOT NULL DEFAULT 0,
    last_sent_at  timestamptz NOT NULL DEFAULT now()
  )
`)
  .then(() => console.log('Tabel pending_registrations siap'))
  .catch((err) => console.error('GAGAL:', err.message))
  .finally(() => pool.end());