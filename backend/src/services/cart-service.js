const { pool } = require('../config/db');

function formatCourse(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    instructor: row.instructor,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    price: Number(row.price),
    originalPrice: Number(row.original_price),
    enrolledCount: row.enrolled_count,
    durationHours: row.duration_hours,
    level: row.level,
    language: row.language,
    certificateIncluded: Boolean(row.certificate_included),
    description: row.description,
    thumbnailEmoji: row.thumbnail_emoji,
    thumbnailGradient: row.thumbnail_gradient
  };
}

async function getCartPayload(userId, executor = pool) {
  const [rows] = await executor.query(
    `
    SELECT
      c.*, ci.quantity,
      (c.price * ci.quantity) AS line_total
    FROM cart_items ci
    INNER JOIN courses c ON c.id = ci.course_id
    WHERE ci.user_id = ?
    ORDER BY ci.updated_at DESC
    `,
    [userId]
  );

  const items = rows.map((row) => ({
    course: formatCourse(row),
    quantity: row.quantity,
    lineTotal: Number(row.line_total)
  }));

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);

  return {
    items,
    totals: {
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      total: subtotal,
      currency: 'USD'
    }
  };
}

module.exports = {
  getCartPayload,
  formatCourse
};
