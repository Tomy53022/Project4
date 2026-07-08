// api/usuarios/index.js
// GET  /api/usuarios  -> lista las cuentas (sin contraseñas)
// POST /api/usuarios  -> crea una cuenta { usuario, correo, contrasena, rol }

const bcrypt = require('bcryptjs');
const { ensureTable, sql } = require('../_db');

module.exports = async (req, res) => {
  try {
    await ensureTable();

    if (req.method === 'GET') {
      const { rows } = await sql`
        SELECT id, usuario, correo, rol, creado_en
        FROM usuarios
        ORDER BY id DESC
      `;
      return res.status(200).json(rows);
    }

    if (req.method === 'POST') {
      const { usuario, correo, contrasena, rol } = req.body || {};

      if (!usuario || !correo || !contrasena || !rol) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
      }

      const { rows: existentes } = await sql`
        SELECT id FROM usuarios WHERE usuario = ${usuario} OR correo = ${correo}
      `;

      if (existentes.length > 0) {
        return res.status(409).json({ error: 'Ya existe una cuenta con ese usuario o correo.' });
      }

      const hash = bcrypt.hashSync(contrasena, 10);

      const { rows } = await sql`
        INSERT INTO usuarios (usuario, correo, contrasena_hash, rol)
        VALUES (${usuario}, ${correo}, ${hash}, ${rol})
        RETURNING id, usuario, correo, rol
      `;

      return res.status(201).json(rows[0]);
    }

    return res.status(405).json({ error: 'Método no permitido.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error del servidor.' });
  }
};
