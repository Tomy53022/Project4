// api/_db.js
// Helper compartido: conexión a Vercel Postgres y creación de la tabla
// de usuarios si todavía no existe. Se ejecuta de forma perezosa en
// cada función serverless (no hay un "arranque" único como en un
// servidor tradicional).

const { sql } = require('@vercel/postgres');

let tablaLista = false;

async function ensureTable() {
  if (tablaLista) return;

  await sql`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      usuario TEXT UNIQUE NOT NULL,
      correo TEXT UNIQUE NOT NULL,
      contrasena_hash TEXT NOT NULL,
      rol TEXT NOT NULL,
      creado_en TIMESTAMP NOT NULL DEFAULT now()
    )
  `;

  tablaLista = true;
}

module.exports = { ensureTable, sql };
