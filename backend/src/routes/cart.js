const express = require('express');
const { pool } = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { parsePositiveInteger } = require('../utils/validation');
const { getCartPayload } = require('../services/cart-service');

const router = express.Router();

router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const payload = await getCartPayload(req.session.userId);
    return res.json(payload);
  } catch (error) {
    return next(error);
  }
});

router.post('/items', async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const courseId = parsePositiveInteger(req.body?.courseId);
    const quantity = parsePositiveInteger(req.body?.quantity) || 1;

    if (!courseId) {
      return res.status(400).json({ message: 'A valid courseId is required.' });
    }

    const [[course]] = await pool.query('SELECT id FROM courses WHERE id = ?', [courseId]);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    await pool.query(
      `
      INSERT INTO cart_items (user_id, course_id, quantity)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        quantity = GREATEST(1, quantity + VALUES(quantity)),
        updated_at = CURRENT_TIMESTAMP
      `,
      [userId, courseId, quantity]
    );

    const payload = await getCartPayload(userId);
    return res.status(201).json(payload);
  } catch (error) {
    return next(error);
  }
});

router.patch('/items/:courseId', async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const courseId = parsePositiveInteger(req.params.courseId);
    const quantity = parsePositiveInteger(req.body?.quantity);

    if (!courseId || !quantity) {
      return res.status(400).json({ message: 'Valid courseId and quantity are required.' });
    }

    const [result] = await pool.query(
      'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND course_id = ?',
      [quantity, userId, courseId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Cart item not found.' });
    }

    const payload = await getCartPayload(userId);
    return res.json(payload);
  } catch (error) {
    return next(error);
  }
});

router.delete('/items/:courseId', async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const courseId = parsePositiveInteger(req.params.courseId);

    if (!courseId) {
      return res.status(400).json({ message: 'Valid courseId is required.' });
    }

    await pool.query('DELETE FROM cart_items WHERE user_id = ? AND course_id = ?', [userId, courseId]);

    const payload = await getCartPayload(userId);
    return res.json(payload);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
