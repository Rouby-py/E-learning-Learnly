const express = require('express');
const { pool } = require('../config/db');
const { sanitizeString } = require('../utils/validation');
const { formatCourse } = require('../services/cart-service');

const router = express.Router();

const SORT_MAP = {
  popular: 'c.enrolled_count DESC, c.id DESC',
  rating: 'c.rating DESC, c.id DESC',
  'price-low': 'c.price ASC, c.id DESC',
  'price-high': 'c.price DESC, c.id DESC',
  title: 'c.title ASC'
};

router.get('/', async (req, res, next) => {
  try {
    const search = sanitizeString(req.query.search);
    const category = sanitizeString(req.query.category).toLowerCase();
    const sort = sanitizeString(req.query.sort) || 'popular';

    const where = [];
    const params = [];

    if (search) {
      where.push('(c.title LIKE ? OR c.instructor LIKE ? OR c.description LIKE ?)');
      const value = `%${search}%`;
      params.push(value, value, value);
    }

    if (category && category !== 'all') {
      where.push('c.category = ?');
      params.push(category);
    }

    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const orderBy = SORT_MAP[sort] || SORT_MAP.popular;

    const [rows] = await pool.query(
      `
      SELECT
        c.id,
        c.title,
        c.slug,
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
      FROM courses c
      ${whereClause}
      ORDER BY ${orderBy}
      `,
      params
    );

    return res.json({
      courses: rows.map((row) => ({
        ...formatCourse(row),
        slug: row.slug
      }))
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid course id.' });
    }

    const [rows] = await pool.query(
      `
      SELECT
        c.id,
        c.title,
        c.slug,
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
      FROM courses c
      WHERE c.id = ?
      LIMIT 1
      `,
      [id]
    );

    const course = rows[0];
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    return res.json({
      course: {
        ...formatCourse(course),
        slug: course.slug
      }
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
