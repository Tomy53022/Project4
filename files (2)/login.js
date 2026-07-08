// api/login.js
// POST /api/login  ->  { usuario, contrasena }

const bcrypt = require('bcryptjs');
const { ensureTable, sql } = require('./_db');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido.' });
  }

  try {
    await ensureTable();

    const { usuario, contrasena } = req.body || {};

    if (!usuario || !contrasena) {
      return res.status(400).json({ error: 'Usuario y contraseña son obligatorios.' });
    }

    const { rows } = await sql`SELECT * FROM usuarios WHERE usuario = ${usuario}`;
    const fila = rows[0];

    if (!fila) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }

    const claveCorrecta = bcrypt.compareSync(contrasena, fila.contrasena_hash);
    if (!claveCorrecta) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }

    return res.status(200).json({
      ok: true,
      usuario: fila.usuario,
      correo: fila.correo,
      rol: fila.rol
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error del servidor.' });
  }
};
