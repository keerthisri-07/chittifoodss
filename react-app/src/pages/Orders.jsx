import { useState, useEffect } from 'react';
import { useNotification } from '../contexts/NotificationContext';

const statusStages = [
  { key: 'placed', label: 'Order Placed', etaMin: 15 },
  { key: 'preparing', label: 'Preparing', etaMin: 10 },
  { key: 'out', label: 'Out for Delivery', etaMin: 5 },
  { key: 'delivered', label: 'Delivered', etaMin: 0 },
];

export default function Orders() {
  const { show } = useNotification();
  const [lastOrder, setLastOrder] = useState(null);
  const [status, setStatus] = useState('placed');

  useEffect(() => {
    try { setLastOrder(JSON.parse(localStorage.getItem('chittiLastOrder'))); } catch {}
    setStatus(localStorage.getItem('chittiOrderStatus') || 'placed');
  }, []);

  const refresh = () => {
    const idx = statusStages.findIndex(s => s.key === status);
    if (idx < statusStages.length - 1) {
      const next = statusStages[idx + 1].key;
      localStorage.setItem('chittiOrderStatus', next);
      setStatus(next);
    }
    show('Status updated!', 'info');
  };

  const stageIdx = statusStages.findIndex(s => s.key === status);
  const currentStage = statusStages[stageIdx] || statusStages[0];

  if (!lastOrder) {
    return (
      <main className="orders-page">
        <div className="container">
          <div className="empty-state"><h2>No orders yet</h2><p>Place an order from our menu to see tracking here.</p></div>
        </div>
      </main>
    );
  }

  const paymentLabels = { cod: 'Cash on Delivery', upi: 'UPI', card: 'Card' };

  return (
    <main className="orders-page">
      <div className="container">
        <div className="section-header">
          <h1>Order Tracking</h1>
          <button className="btn btn-outline" onClick={refresh}>🔄 Refresh status</button>
        </div>

        <div className="order-card">
          <div className="order-meta">
            <span className="order-total">Total: ₹{lastOrder.total}</span>
            {currentStage.key === 'delivered' ? (
              <span className="estimate">Delivered! Enjoy your meal.</span>
            ) : (
              <span className="estimate">~ {currentStage.etaMin} mins</span>
            )}
          </div>
          {lastOrder.address && (
            <p className="order-address">
              Delivering to: {lastOrder.address}
              {lastOrder.contact && ` | Contact: ${lastOrder.contact}`}
            </p>
          )}
          {lastOrder.paymentMethod && (
            <p className="order-payment">Payment: {paymentLabels[lastOrder.paymentMethod] || lastOrder.paymentMethod}</p>
          )}

          <div className="tracker">
            {statusStages.map((stage, i) => (
              <div key={stage.key} className={`tracker-step${i <= stageIdx ? ' active' : ''}${i === stageIdx ? ' current' : ''}`}>
                <div className="step-marker">{i <= stageIdx ? '✔' : (i + 1)}</div>
                <div>
                  <strong>{stage.label}</strong>
                  {i === stageIdx && <span className="step-eta">~ {stage.etaMin} min</span>}
                </div>
              </div>
            ))}
          </div>

          <h3 className="items-heading">Items Ordered</h3>
          <ul className="order-items-list">
            {lastOrder.items.map(item => (
              <li key={item.id}>{item.name} × {item.quantity} — ₹{item.price * item.quantity}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
