import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../api/client';
import { formatCurrency, formatDate, getErrorMessage } from '../utils/format';

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadOrder() {
      try {
        setLoading(true);
        const { data } = await apiClient.get(`/orders/${orderId}`);
        if (!ignore) {
          setOrder(data.order);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, 'Could not load your order details.'));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadOrder();
    return () => {
      ignore = true;
    };
  }, [orderId]);

  if (loading) {
    return <div className="container page-shell">Loading order details...</div>;
  }

  if (error || !order) {
    return (
      <div className="container page-shell">
        <p className="feedback error">{error || 'Order not found.'}</p>
      </div>
    );
  }

  return (
    <section className="container success-page">
      <div className="success-card">
        <p className="eyebrow">Payment Successful</p>
        <h1>Thank you for your purchase.</h1>
        <p>
          Order <strong>{order.orderNumber}</strong> was placed on {formatDate(order.createdAt)}.
        </p>

        <div className="success-list">
          {order.items.map((item) => (
            <div key={item.id} className="success-item">
              <span>{item.course.title}</span>
              <strong>{formatCurrency(item.lineTotal)}</strong>
            </div>
          ))}
        </div>

        <div className="success-total">
          <span>Total Paid</span>
          <strong>{formatCurrency(order.total)}</strong>
        </div>

        <div className="success-actions">
          <button className="btn btn-primary" onClick={() => navigate('/my-learning')}>
            Go to My Learning
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </section>
  );
}
