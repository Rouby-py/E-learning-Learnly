const express = require('express');
const { pool } = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { parsePositiveInteger } = require('../utils/validation');
const { processDemoPayment } = require('../services/payment-service');
const { createOrderNumber } = require('../utils/order');

const router = express.Router();

router.use(requireAuth);

function paymentStatusCode(status) {
  if (status === 'invalid') return 400;
  if (status === 'declined') return 402;
  return 200;
}

function paymentAuditPayload(payment, cardLast4) {
  return JSON.stringify({
    cardholderName: String(payment?.cardholderName || '').trim(),
    cardLast4,
    expiry: String(payment?.expiry || '').trim()
  });
}

async function createOrderWithItems({ connection, userId, items, total }) {
  const orderNumber = createOrderNumber();

  const [orderInsert] = await connection.query(
    `
    INSERT INTO orders (user_id, order_number, status, subtotal, total, currency)
    VALUES (?, ?, 'paid', ?, ?, 'USD')
    `,
    [userId, orderNumber, total, total]
  );

  const orderId = orderInsert.insertId;

  for (const item of items) {
    const lineTotal = item.price * item.quantity;

    const [orderItemInsert] = await connection.query(
      `
      INSERT INTO order_items (order_id, course_id, unit_price, quantity, line_total)
      VALUES (?, ?, ?, ?, ?)
      `,
      [orderId, item.courseId, item.price, item.quantity, lineTotal]
    );

    await connection.query(
      `
      INSERT INTO enrollments (user_id, course_id, order_item_id)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE order_item_id = VALUES(order_item_id)
      `,
      [userId, item.courseId, orderItemInsert.insertId]
    );

    await connection.query(
      'UPDATE courses SET enrolled_count = enrolled_count + ? WHERE id = ?',
      [item.quantity, item.courseId]
    );
  }

  return { orderId, orderNumber };
}

async function insertPaymentAttempt({
  userId,
  amount,
  paymentType,
  payment,
  result
}) {
  const [insertResult] = await pool.query(
    `
    INSERT INTO payments (
      order_id,
      user_id,
      provider,
      payment_type,
      status,
      amount,
      currency,
      transaction_reference,
      card_holder,
      card_last4,
      failure_reason,
      request_payload
    )
    VALUES (?, ?, 'demo', ?, ?, ?, 'USD', ?, ?, ?, ?, ?)
    `,
    [
      null,
      userId,
      paymentType,
      result.status,
      amount,
      result.transactionReference,
      String(payment?.cardholderName || '').trim(),
      result.cardLast4,
      result.failureReason,
      paymentAuditPayload(payment, result.cardLast4)
    ]
  );

  return insertResult.insertId;
}

router.post('/buy-now', async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const courseId = parsePositiveInteger(req.body?.courseId);
    const payment = req.body?.payment || {};

    if (!courseId) {
      return res.status(400).json({ message: 'A valid courseId is required.' });
    }

    const [[course]] = await pool.query(
      'SELECT id, price FROM courses WHERE id = ? LIMIT 1',
      [courseId]
    );

    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const amount = Number(course.price);
    const paymentResult = processDemoPayment({ payment, amount });

    const paymentId = await insertPaymentAttempt({
      userId,
      amount,
      paymentType: 'buy_now',
      payment,
      result: paymentResult
    });

    if (paymentResult.status !== 'approved') {
      return res.status(paymentStatusCode(paymentResult.status)).json({
        message: paymentResult.failureReason,
        status: paymentResult.status,
        transactionReference: paymentResult.transactionReference
      });
    }

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const { orderId, orderNumber } = await createOrderWithItems({
        connection,
        userId,
        items: [{ courseId, quantity: 1, price: amount }],
        total: amount
      });

      await connection.query('DELETE FROM cart_items WHERE user_id = ? AND course_id = ?', [
        userId,
        courseId
      ]);

      await connection.query('UPDATE payments SET order_id = ? WHERE id = ?', [orderId, paymentId]);

      await connection.commit();

      return res.status(201).json({
        message: 'Payment successful.',
        status: 'approved',
        orderId,
        orderNumber,
        transactionReference: paymentResult.transactionReference
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    return next(error);
  }
});

router.post('/cart', async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const payment = req.body?.payment || {};

    const [cartRows] = await pool.query(
      `
      SELECT
        ci.course_id,
        ci.quantity,
        c.price
      FROM cart_items ci
      INNER JOIN courses c ON c.id = ci.course_id
      WHERE ci.user_id = ?
      ORDER BY ci.updated_at DESC
      `,
      [userId]
    );

    if (!cartRows.length) {
      return res.status(400).json({ message: 'Your cart is empty.' });
    }

    const items = cartRows.map((row) => ({
      courseId: row.course_id,
      quantity: row.quantity,
      price: Number(row.price)
    }));

    const amount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const paymentResult = processDemoPayment({ payment, amount });

    const paymentId = await insertPaymentAttempt({
      userId,
      amount,
      paymentType: 'cart',
      payment,
      result: paymentResult
    });

    if (paymentResult.status !== 'approved') {
      return res.status(paymentStatusCode(paymentResult.status)).json({
        message: paymentResult.failureReason,
        status: paymentResult.status,
        transactionReference: paymentResult.transactionReference
      });
    }

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const { orderId, orderNumber } = await createOrderWithItems({
        connection,
        userId,
        items,
        total: amount
      });

      await connection.query('DELETE FROM cart_items WHERE user_id = ?', [userId]);
      await connection.query('UPDATE payments SET order_id = ? WHERE id = ?', [orderId, paymentId]);

      await connection.commit();

      return res.status(201).json({
        message: 'Payment successful.',
        status: 'approved',
        orderId,
        orderNumber,
        transactionReference: paymentResult.transactionReference
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
