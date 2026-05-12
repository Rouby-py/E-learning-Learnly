import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useCart } from '../contexts/CartContext';
import { formatCurrency, getErrorMessage } from '../utils/format';

export default function CartPage() {
  const navigate = useNavigate();
  const { refreshCart } = useCart();

  const [payload, setPayload] = useState({ items: [], totals: { subtotal: 0, total: 0, itemCount: 0 } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadCart() {
    try {
      setLoading(true);
      setError('');
      const { data } = await apiClient.get('/cart');
      setPayload(data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not load your cart.'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function updateQuantity(courseId, quantity) {
    if (quantity <= 0) {
      await removeItem(courseId);
      return;
    }

    try {
      const { data } = await apiClient.patch(`/cart/items/${courseId}`, { quantity });
      setPayload(data);
      refreshCart();
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not update quantity.'));
    }
  }

  async function removeItem(courseId) {
    try {
      const { data } = await apiClient.delete(`/cart/items/${courseId}`);
      setPayload(data);
      refreshCart();
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not remove item.'));
    }
  }

  if (loading) {
    return <div className="container page-shell">Loading your cart...</div>;
  }

  return (
    <section className="container cart-page">
      <div className="cart-header">
        <h1>Your Cart</h1>
        <p>{payload.totals.itemCount || 0} item(s)</p>
      </div>

      {error ? <p className="feedback error">{error}</p> : null}

      {payload.items.length === 0 ? (
        <div className="state-card">
          <p>Your cart is empty.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Browse Courses
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {payload.items.map((item) => (
              <article key={item.course.id} className="cart-item">
                <div className="cart-item-thumb" style={{ background: item.course.thumbnailGradient }}>
                  {item.course.thumbnailEmoji}
                </div>
                <div className="cart-item-info">
                  <h3>{item.course.title}</h3>
                  <p>By {item.course.instructor}</p>
                  <p>{formatCurrency(item.course.price)} each</p>
                </div>
                <div className="cart-qty">
                  <button onClick={() => updateQuantity(item.course.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.course.id, item.quantity + 1)}>+</button>
                </div>
                <div className="cart-line-total">{formatCurrency(item.lineTotal)}</div>
                <button className="btn btn-ghost" onClick={() => removeItem(item.course.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>{formatCurrency(payload.totals.subtotal)}</strong>
            </div>
            <div>
              <span>Total</span>
              <strong>{formatCurrency(payload.totals.total)}</strong>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/checkout?mode=cart')}>
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
