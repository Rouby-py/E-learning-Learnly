import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../api/client';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { formatCompactNumber, formatCurrency, getErrorMessage } from '../utils/format';

export default function CourseDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [course, setCourse] = useState(null);
  const [relatedCourses, setRelatedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadCourse() {
      try {
        setLoading(true);
        setError('');

        const { data } = await apiClient.get(`/courses/${id}`);
        if (ignore) return;

        setCourse(data.course);

        const related = await apiClient.get('/courses', {
          params: {
            category: data.course.category,
            sort: 'popular'
          }
        });

        if (!ignore) {
          setRelatedCourses(
            (related.data.courses || []).filter((item) => item.id !== data.course.id).slice(0, 3)
          );
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, 'Unable to load this course.'));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCourse();
    return () => {
      ignore = true;
    };
  }, [id]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = window.setTimeout(() => setFeedback(''), 2500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const infoCards = useMemo(() => {
    if (!course) return [];
    return [
      { label: 'Level', value: course.level },
      { label: 'Language', value: course.language },
      { label: 'Duration', value: `${course.durationHours} hours` },
      { label: 'Certificate', value: course.certificateIncluded ? 'Included' : 'Not included' }
    ];
  }, [course]);

  function goToLogin(returnTo) {
    navigate(`/login?returnTo=${encodeURIComponent(returnTo)}`);
  }

  async function onAddToCart(courseId) {
    if (!isAuthenticated) {
      goToLogin(`/courses/${courseId}`);
      return;
    }

    try {
      await addToCart(courseId, 1);
      setFeedback('Course added to cart.');
    } catch (requestError) {
      setFeedback(getErrorMessage(requestError, 'Could not add to cart.'));
    }
  }

  function onBuyNow(courseId) {
    if (!isAuthenticated) {
      goToLogin(`/checkout?mode=buy-now&courseId=${courseId}`);
      return;
    }

    navigate(`/checkout?mode=buy-now&courseId=${courseId}`);
  }

  if (loading) {
    return <div className="container page-shell">Loading course...</div>;
  }

  if (error || !course) {
    return (
      <div className="container page-shell">
        <p className="feedback error">{error || 'Course not found.'}</p>
      </div>
    );
  }

  return (
    <div className="container details-page">
      <section className="details-hero">
        <div className="details-main">
          <p className="eyebrow">{course.category.replace('-', ' ')}</p>
          <h1>{course.title}</h1>
          <p>{course.description}</p>

          <div className="details-metrics">
            <span>⭐ {course.rating}</span>
            <span>📝 {formatCompactNumber(course.reviewsCount)} reviews</span>
            <span>👥 {formatCompactNumber(course.enrolledCount)} learners</span>
          </div>

          <div className="details-actions">
            <button className="btn btn-secondary" onClick={() => onAddToCart(course.id)}>
              Add to Cart
            </button>
            <button className="btn btn-primary" onClick={() => onBuyNow(course.id)}>
              Buy Now
            </button>
          </div>

          {feedback ? <p className="feedback success">{feedback}</p> : null}
        </div>

        <aside className="details-sidebar">
          <div className="price-stack">
            <strong>{formatCurrency(course.price)}</strong>
            <span>{formatCurrency(course.originalPrice)}</span>
          </div>

          <div className="sidebar-grid">
            {infoCards.map((item) => (
              <div key={item.label} className="sidebar-item">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="details-related">
        <h2>Related courses</h2>
        {relatedCourses.length === 0 ? (
          <p>No related courses available right now.</p>
        ) : (
          <div className="course-grid">
            {relatedCourses.map((item) => (
              <CourseCard
                key={item.id}
                course={item}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
