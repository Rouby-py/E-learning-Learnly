import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import MyLearningPage from './pages/MyLearningPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import RegisterPage from './pages/RegisterPage';

function NotFoundPage() {
  return (
    <div className="container page-shell">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <a className="btn btn-primary" href="/">
        Back to Home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses/:id" element={<CourseDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          <Route path="/my-learning" element={<MyLearningPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
