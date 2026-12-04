import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export default pool;
