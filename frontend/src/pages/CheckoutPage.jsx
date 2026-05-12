import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import apiClient from '../api/client';
import { useCart } from '../contexts/CartContext';
import { formatCurrency, getErrorMessage } from '../utils/format';

const initialPaymentState = {
  cardholderName: '',
  cardNumber: '',
  expiry: '',
  cvv: ''
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshCart } = useCart();

  const mode = searchParams.get('mode') || 'cart';
  const courseId = searchParams.get('courseId');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [payment, setPayment] = useState(initialPaymentState);

  const [buyNowCourse, setBuyNowCourse] = useState(null);
  const [cartPayload, setCartPayload] = useState({ items: [], totals: { total: 0 } });

  useEffect(() => {
    let ignore = false;

    async function prepareCheckout() {
      try {
        setLoading(true);
        setError('');

        if (mode === 'buy-now') {
          if (!courseId) {
            throw new Error('Missing courseId for Buy Now checkout.');
          }

          const { data } = await apiClient.get(`/courses/${courseId}`);
          if (!ignore) {
            setBuyNowCourse(data.course);
          }
        } else {
          const { data } = await apiClient.get('/cart');
          if (!ignore) {
            setCartPayload(data);
          }
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, requestError.message || 'Could not initialize checkout.'));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    prepareCheckout();
    return () => {
      ignore = true;
    };
  }, [mode, courseId]);

  const total = useMemo(() => {
    if (mode === 'buy-now') {
      return buyNowCourse ? Number(buyNowCourse.price) : 0;
    }

    return Number(cartPayload?.totals?.total || 0);
  }, [mode, buyNowCourse, cartPayload]);

  function updateField(field, value) {
    setPayment((prev) => ({ ...prev, [field]: value }));
  }

  async function submitPayment(event) {
    event.preventDefault();
    setError('');

    try {
      setSubmitting(true);

      const endpoint = mode === 'buy-now' ? '/checkout/buy-now' : '/checkout/cart';
      const body = mode === 'buy-now' ? { courseId: Number(courseId), payment } : { payment };

      const { data } = await apiClient.post(endpoint, body);
      await refreshCart();

      navigate(`/order-success/${data.orderId}`);
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Payment could not be completed.'));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="container page-shell">Preparing checkout...</div>;
  }

  if (error && !submitting) {
    return (
      <div className="container page-shell">
        <p className="feedback error">{error}</p>
      </div>
    );
  }

  const isCartEmpty = mode === 'cart' && cartPayload.items.length === 0;

  if (isCartEmpty) {
    return (
      <div className="container page-shell">
        <p>Your cart is empty.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Explore Courses
        </button>
      </div>
    );
  }

  return (
    <section className="container checkout-page">
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submitPayment}>
          <h1>Checkout</h1>
          <p className="checkout-note">
            Demo gateway: use a valid test card like <code>4242 4242 4242 4242</code>. To trigger a
            decline, use a valid card number ending with <code>0000</code>.
          </p>

          <label>
            Cardholder Name
            <input
              type="text"
              value={payment.cardholderName}
              onChange={(event) => updateField('cardholderName', event.target.value)}
              required
            />
          </label>

          <label>
            Card Number
            <input
              type="text"
              value={payment.cardNumber}
              onChange={(event) => updateField('cardNumber', event.target.value)}
              placeholder="4242 4242 4242 4242"
              required
            />
          </label>

          <div className="checkout-two-col">
            <label>
              Expiry (MM/YY)
              <input
                type="text"
                value={payment.expiry}
                onChange={(event) => updateField('expiry', event.target.value)}
                placeholder="12/30"
                required
              />
            </label>

            <label>
              CVV
              <input
                type="password"
                value={payment.cvv}
                onChange={(event) => updateField('cvv', event.target.value)}
                placeholder="123"
                required
              />
            </label>
          </div>

          {error ? <p className="feedback error">{error}</p> : null}

          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Processing...' : `Pay ${formatCurrency(total)}`}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Summary</h2>
          {mode === 'buy-now' && buyNowCourse ? (
            <div className="summary-item">
              <div>
                <p>{buyNowCourse.title}</p>
                <small>{buyNowCourse.instructor}</small>
              </div>
              <strong>{formatCurrency(buyNowCourse.price)}</strong>
            </div>
          ) : (
            cartPayload.items.map((item) => (
              <div key={item.course.id} className="summary-item">
                <div>
                  <p>{item.course.title}</p>
                  <small>Qty: {item.quantity}</small>
                </div>
                <strong>{formatCurrency(item.lineTotal)}</strong>
              </div>
            ))
          )}

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
