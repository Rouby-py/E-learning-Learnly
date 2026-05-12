import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { formatDate, getErrorMessage } from '../utils/format';

export default function MyLearningPage() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadEnrollments() {
      try {
        setLoading(true);
        const { data } = await apiClient.get('/enrollments');
        if (!ignore) {
          setCourses(data.courses || []);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, 'Could not load your learning library.'));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadEnrollments();
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return <div className="container page-shell">Loading your courses...</div>;
  }

  return (
    <section className="container learning-page">
      <div className="learning-header">
        <h1>My Learning</h1>
        <p>{courses.length} course(s) enrolled</p>
      </div>

      {error ? <p className="feedback error">{error}</p> : null}

      {courses.length === 0 ? (
        <div className="state-card">
          <p>You have not purchased any courses yet.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Explore Courses
          </button>
        </div>
      ) : (
        <div className="learning-grid">
          {courses.map((course) => (
            <article key={course.id} className="learning-card">
              <div className="learning-cover" style={{ background: course.thumbnailGradient }}>
                {course.thumbnailEmoji}
              </div>
              <div>
                <h3>{course.title}</h3>
                <p>By {course.instructor}</p>
                <p>Enrolled: {formatDate(course.enrolledAt)}</p>
                <button className="btn btn-secondary" onClick={() => navigate(`/courses/${course.id}`)}>
                  Review Course
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
