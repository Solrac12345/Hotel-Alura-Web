const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, fecha_entrada, fecha_salida, valor, forma_de_pago FROM reservas'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener reservas' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, fecha_entrada, fecha_salida, valor, forma_de_pago FROM reservas WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener reserva' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { fecha_entrada, fecha_salida, valor, forma_de_pago } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO reservas(fecha_entrada, fecha_salida, valor, forma_de_pago) VALUES (?, ?, ?, ?)',
      [fecha_entrada, fecha_salida, valor, forma_de_pago]
    );
    res.status(201).json({ id: result.insertId, fecha_entrada, fecha_salida, valor, forma_de_pago });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear reserva' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { fecha_entrada, fecha_salida, valor, forma_de_pago } = req.body;
    const [result] = await pool.execute(
      'UPDATE reservas SET fecha_entrada = ?, fecha_salida = ?, valor = ?, forma_de_pago = ? WHERE id = ?',
      [fecha_entrada, fecha_salida, valor, forma_de_pago, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json({ id: Number(req.params.id), fecha_entrada, fecha_salida, valor, forma_de_pago });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar reserva' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM reservas WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json({ message: 'Reserva eliminada' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar reserva' });
  }
});

module.exports = router;
