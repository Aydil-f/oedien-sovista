const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgresql://postgres:PKeRlrBspBQSDGUKWUaevDqZOpdRzDPq@monorail.proxy.rlwy.net:42821/railway',
  ssl: { rejectUnauthorized: false },
});
(async () => {
  const sqls = [
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT '-'",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar text",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen timestamptz",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS fcm_token text",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now()",
  ];
  for (const s of sqls) { await pool.query(s); console.log('OK:', s); }
  await pool.end();
})().catch((e) => { console.error(e.message); process.exit(1); });