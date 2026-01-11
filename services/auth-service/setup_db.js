const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: 'postgres',
});

const dbs = ['ecommerce_auth', 'ecommerce_products', 'ecommerce_orders'];

async function setup() {
  try {
    await client.connect();
    console.log('Connected to Postgres');

    for (const dbName of dbs) {
      const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);
      if (res.rowCount === 0) {
        await client.query(`CREATE DATABASE ${dbName}`);
        console.log(`Created database: ${dbName}`);
      } else {
        console.log(`Database exists: ${dbName}`);
      }
    }
  } catch (err) {
    console.error('Error creating databases:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

setup();
