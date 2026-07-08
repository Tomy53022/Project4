// api/usuarios/[id].js
// DELETE /api/usuarios/:id

const { ensureTable, sql } = require('../_db');

module.exports = async (req, res) => {
  try {
    await ensureTable();

    if (req.method !== 'DELETE') {
      return res.status(405).json({ error: 'Método no permitido.' });
    }

    const { id } = req.query;
    await sql`DELETE FROM usuarios WHERE id = ${id}`;

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error del servidor.' });
  }
};
