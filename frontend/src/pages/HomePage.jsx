import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { getErrorMessage } from '../utils/format';

const categories = [
  { label: 'All', value: 'all' },
  { label: 'Development', value: 'development' },
  { label: 'Design', value: 'design' },
  { label: 'Business', value: 'business' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Photography', value: 'photography' },
  { label: 'Music', value: 'music' },
  { label: 'Data Science', value: 'data-science' }
];

export default function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('popular');
  const [busyCourseId, setBusyCourseId] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadCourses() {
      try {
        setLoading(true);
        setError('');

        const { data } = await apiClient.get('/courses', {
          params: {
            search: search.trim() || undefined,
            category,
            sort
          }
        });

        if (!ignore) {
          setCourses(data.courses || []);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, 'Unable to load courses right now.'));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCourses();
    return () => {
      ignore = true;
    };
  }, [search, category, sort]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = window.setTimeout(() => setFeedback(''), 2500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const subtitle = useMemo(() => {
    if (loading) return 'Loading courses...';
    return `${courses.length} courses available`;
  }, [loading, courses.length]);

  function redirectToLogin(returnTo) {
    navigate(`/login?returnTo=${encodeURIComponent(returnTo)}`);
  }

  async function handleAddToCart(courseId) {
    if (!isAuthenticated) {
      redirectToLogin(`${location.pathname}${location.search}` || '/');
      return;
    }

    try {
      setBusyCourseId(courseId);
      await addToCart(courseId, 1);
      setFeedback('Course added to cart.');
    } catch (requestError) {
      setFeedback(getErrorMessage(requestError, 'Could not add course to cart.'));
    } finally {
      setBusyCourseId(null);
    }
  }

  function handleBuyNow(courseId) {
    if (!isAuthenticated) {
      redirectToLogin(`/checkout?mode=buy-now&courseId=${courseId}`);
      return;
    }

    navigate(`/checkout?mode=buy-now&courseId=${courseId}`);
  }

  return (
    <div className="home-page">
      <section className="hero-section container">
        <div className="hero-copy">
          <span className="eyebrow">LearnVerse V2</span>
          <h1>Build your career with premium online courses.</h1>
          <p>
            A modern learning marketplace with real checkout flow, secure login, and instant
            access to purchased courses.
          </p>
          <div className="hero-kpis">
            <div>
              <strong>12+</strong>
              <span>Expert-led tracks</span>
            </div>
            <div>
              <strong>25K+</strong>
              <span>Global learners</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>Satisfaction</span>
            </div>
          </div>
        </div>
        <div className="hero-panel">
          <h3>Find your next skill</h3>
          <p>{subtitle}</p>
          <div className="hero-panel-grid">
            <div>
              <span className="hero-icon">💻</span>
              <p>Development</p>
            </div>
            <div>
              <span className="hero-icon">🎨</span>
              <p>Design</p>
            </div>
            <div>
              <span className="hero-icon">📈</span>
              <p>Business</p>
            </div>
            <div>
              <span className="hero-icon">📊</span>
              <p>Data</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container filters-section">
        <div className="toolbar-row">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by course title or instructor..."
            className="search-input"
          />

          <select value={sort} onChange={(event) => setSort(event.target.value)} className="select-input">
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="title">Title: A-Z</option>
          </select>
        </div>

        <div className="chips-row" role="tablist" aria-label="Course categories">
          {categories.map((item) => (
            <button
              key={item.value}
              className={item.value === category ? 'chip-btn active' : 'chip-btn'}
              onClick={() => setCategory(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {feedback ? <p className="feedback success">{feedback}</p> : null}
        {error ? <p className="feedback error">{error}</p> : null}
      </section>

      <section className="container catalog-section">
        {loading ? (
          <div className="state-card">Loading the catalog...</div>
        ) : courses.length === 0 ? (
          <div className="state-card">No courses matched your filters.</div>
        ) : (
          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                busy={busyCourseId === course.id}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
