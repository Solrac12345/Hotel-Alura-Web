const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva FROM huespedes'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener huéspedes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva FROM huespedes WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Huésped no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener huésped' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO huespedes(nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva]
    );
    res.status(201).json({ id: result.insertId, nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear huésped' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva } = req.body;
    const [result] = await pool.execute(
      'UPDATE huespedes SET nombre = ?, apellido = ?, fecha_nacimiento = ?, nacionalidad = ?, telefono = ?, id_reserva = ? WHERE id = ?',
      [nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Huésped no encontrado' });
    res.json({ id: Number(req.params.id), nombre, apellido, fecha_nacimiento, nacionalidad, telefono, id_reserva });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar huésped' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM huespedes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Huésped no encontrado' });
    res.json({ message: 'Huésped eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar huésped' });
  }
});

module.exports = router;
