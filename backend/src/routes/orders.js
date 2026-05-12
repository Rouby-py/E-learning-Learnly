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
        o.id,
        o.order_number,
        o.status,
        o.subtotal,
        o.total,
        o.currency,
        o.created_at,
        COUNT(oi.id) AS item_count
      FROM orders o
      LEFT JOIN order_items oi ON oi.order_id = o.id
      WHERE o.user_id = ?
      GROUP BY o.id
      ORDER BY o.created_at DESC
      `,
      [userId]
    );

    return res.json({
      orders: rows.map((row) => ({
        id: row.id,
        orderNumber: row.order_number,
        status: row.status,
        subtotal: Number(row.subtotal),
        total: Number(row.total),
        currency: row.currency,
        itemCount: Number(row.item_count),
        createdAt: row.created_at
      }))
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const orderId = Number.parseInt(req.params.id, 10);

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({ message: 'Invalid order id.' });
    }

    const [orderRows] = await pool.query(
      `
      SELECT id, order_number, status, subtotal, total, currency, created_at
      FROM orders
      WHERE id = ? AND user_id = ?
      LIMIT 1
      `,
      [orderId, userId]
    );

    const order = orderRows[0];
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    const [itemRows] = await pool.query(
      `
      SELECT
        oi.id,
        oi.order_id,
        oi.quantity,
        oi.unit_price,
        oi.line_total,
        c.id AS course_id,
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
      FROM order_items oi
      INNER JOIN courses c ON c.id = oi.course_id
      WHERE oi.order_id = ?
      ORDER BY oi.id ASC
      `,
      [orderId]
    );

    const [paymentRows] = await pool.query(
      `
      SELECT
        id,
        provider,
        payment_type,
        status,
        amount,
        currency,
        transaction_reference,
        card_last4,
        failure_reason,
        created_at
      FROM payments
      WHERE order_id = ?
      ORDER BY id DESC
      LIMIT 1
      `,
      [orderId]
    );

    return res.json({
      order: {
        id: order.id,
        orderNumber: order.order_number,
        status: order.status,
        subtotal: Number(order.subtotal),
        total: Number(order.total),
        currency: order.currency,
        createdAt: order.created_at,
        items: itemRows.map((row) => ({
          id: row.id,
          quantity: row.quantity,
          unitPrice: Number(row.unit_price),
          lineTotal: Number(row.line_total),
          course: {
            ...formatCourse({
              id: row.course_id,
              title: row.title,
              category: row.category,
              instructor: row.instructor,
              rating: row.rating,
              reviews_count: row.reviews_count,
              price: row.price,
              original_price: row.original_price,
              enrolled_count: row.enrolled_count,
              duration_hours: row.duration_hours,
              level: row.level,
              language: row.language,
              certificate_included: row.certificate_included,
              description: row.description,
              thumbnail_emoji: row.thumbnail_emoji,
              thumbnail_gradient: row.thumbnail_gradient
            }),
            slug: row.slug
          }
        })),
        payment: paymentRows[0]
          ? {
              id: paymentRows[0].id,
              provider: paymentRows[0].provider,
              paymentType: paymentRows[0].payment_type,
              status: paymentRows[0].status,
              amount: Number(paymentRows[0].amount),
              currency: paymentRows[0].currency,
              transactionReference: paymentRows[0].transaction_reference,
              cardLast4: paymentRows[0].card_last4,
              failureReason: paymentRows[0].failure_reason,
              createdAt: paymentRows[0].created_at
            }
          : null
      }
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
