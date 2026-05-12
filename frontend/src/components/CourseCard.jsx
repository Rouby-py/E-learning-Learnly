import { useNavigate } from 'react-router-dom';
import { formatCompactNumber, formatCurrency } from '../utils/format';

export default function CourseCard({ course, onAddToCart, onBuyNow, busy = false }) {
  const navigate = useNavigate();

  return (
    <article className="course-card">
      <button
        className="thumb"
        style={{ background: course.thumbnailGradient }}
        onClick={() => navigate(`/courses/${course.id}`)}
        aria-label={`Open ${course.title}`}
      >
        <span className="thumb-emoji">{course.thumbnailEmoji}</span>
      </button>

      <div className="course-body">
        <p className="category">{course.category.replace('-', ' ')}</p>
        <h3>
          <button className="course-title-link" onClick={() => navigate(`/courses/${course.id}`)}>
            {course.title}
          </button>
        </h3>
        <p className="meta-row">By {course.instructor}</p>
        <p className="meta-row">⭐ {course.rating} • {formatCompactNumber(course.reviewsCount)} reviews</p>
        <p className="meta-row">👥 {formatCompactNumber(course.enrolledCount)} learners</p>

        <div className="price-row">
          <strong>{formatCurrency(course.price)}</strong>
          <span className="old-price">{formatCurrency(course.originalPrice)}</span>
        </div>

        <div className="actions-row">
          <button className="btn btn-secondary" disabled={busy} onClick={() => onAddToCart(course.id)}>
            Add to Cart
          </button>
          <button className="btn btn-primary" disabled={busy} onClick={() => onBuyNow(course.id)}>
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}
