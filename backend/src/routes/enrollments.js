const express = require('express');
const { pool } = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { formatCourse } = require('../services/cart-service');

const router = express.Router();

router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const userId = req.session.userId;

    const [rows] = await pool.query(
      `
      SELECT
        e.enrolled_at,
        c.id,
        c.slug,
        c.title,
        c.category,
        c.instructor,
        c.rating,
        c.reviews_count,
        c.price,
        c.original_price,
        c.enrolled_count,
        c.duration_hours,
        c.level,
        c.language,
        c.certificate_included,
        c.description,
        c.thumbnail_emoji,
        c.thumbnail_gradient
      FROM enrollments e
      INNER JOIN courses c ON c.id = e.course_id
      WHERE e.user_id = ?
      ORDER BY e.enrolled_at DESC
      `,
      [userId]
    );

    return res.json({
      courses: rows.map((row) => ({
        ...formatCourse(row),
        slug: row.slug,
        enrolledAt: row.enrolled_at
      }))
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
