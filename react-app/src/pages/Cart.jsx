import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useNotification } from '../contexts/NotificationContext';

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, subtotal } = useCart();
  const { show } = useNotification();
  const navigate = useNavigate();
  const delivery = 30;
  const total = subtotal + (items.length ? delivery : 0);

  const [house, setHouse] = useState('');
  const [colony, setColony] = useState('');
  const [landmark, setLandmark] = useState('');
  const [contact, setContact] = useState('');
  const [payment, setPayment] = useState('cod');
  const [upiId, setUpiId] = useState('');
  const [cardNum, setCardNum] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const placeOrder = () => {
    if (!items.length) return;
    if (!house.trim()) { show('Please enter your House / Flat number.', 'error'); return; }
    if (!colony.trim()) { show('Please enter your Colony / Area.', 'error'); return; }
    if (!contact.trim()) { show('Please enter your contact number.', 'error'); return; }
    if (payment === 'upi' && !upiId.trim()) { show('Please enter your UPI ID.', 'error'); return; }
    if (payment === 'card') {
      if (!cardNum.trim() || cardNum.replace(/\s/g, '').length < 13) { show('Please enter a valid card number.', 'error'); return; }
      if (!cardExpiry.trim() || !/^\d{2}\/\d{2}$/.test(cardExpiry)) { show('Please enter expiry in MM/YY format.', 'error'); return; }
      if (!cardCvv.trim() || cardCvv.length < 3) { show('Please enter a valid CVV.', 'error'); return; }
      if (!cardName.trim()) { show('Please enter the name on your card.', 'error'); return; }
    }

    const address = [house, colony, landmark].filter(Boolean).join(', ');
    localStorage.setItem('chittiLastOrder', JSON.stringify({ items, placedAt: Date.now(), total, address, contact: contact.trim(), paymentMethod: payment }));
    localStorage.setItem('chittiOrderStatus', 'placed');
    clearCart();
    show('🎉 Order placed successfully!', 'success');
    setTimeout(() => navigate('/orders'), 1500);
  };

  if (!items.length) {
    return (
      <main className="cart-page">
        <div className="container">
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <p>Add some delicious items from our menu!</p>
            <button className="btn btn-primary" onClick={() => navigate('/menu')}>Browse Menu</button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">
        <div className="section-header"><h1>Your Cart</h1></div>
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">₹{item.price}</p>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <span className="quantity-label">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
                <div className="cart-item-total">
                  <span>₹{item.price * item.quantity}</span>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>✕</button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="summary-row"><span>Delivery</span><span>₹{delivery}</span></div>
            <div className="summary-row total"><span>Grand total</span><span>₹{total}</span></div>

            <div className="address-group"><label>House / Flat No.</label><input type="text" placeholder="e.g. 12-3-456, Flat 2B" value={house} onChange={e => setHouse(e.target.value)} /></div>
            <div className="address-group"><label>Colony / Area</label><input type="text" placeholder="e.g. Jubilee Hills, Sector 5" value={colony} onChange={e => setColony(e.target.value)} /></div>
            <div className="address-group"><label>Nearby Landmark</label><input type="text" placeholder="e.g. Near City Mall" value={landmark} onChange={e => setLandmark(e.target.value)} /></div>
            <div className="address-group"><label>Contact Number</label><input type="tel" placeholder="+91 98765 43210" value={contact} onChange={e => setContact(e.target.value)} /></div>

            <div className="address-group">
              <label>Payment method</label>
              <select value={payment} onChange={e => setPayment(e.target.value)}>
                <option value="cod">Cash on Delivery</option>
                <option value="upi">UPI</option>
                <option value="card">Card</option>
              </select>
            </div>

            {payment === 'upi' && (
              <div className="payment-details">
                <div className="address-group"><label>UPI ID</label><input type="text" placeholder="e.g. yourname@upi" value={upiId} onChange={e => setUpiId(e.target.value)} /></div>
              </div>
            )}

            {payment === 'card' && (
              <div className="payment-details">
                <div className="address-group"><label>Card Number</label><input type="text" placeholder="1234 5678 9012 3456" maxLength={19} value={cardNum} onChange={e => setCardNum(e.target.value)} /></div>
                <div className="payment-row">
                  <div className="address-group"><label>Expiry (MM/YY)</label><input type="text" placeholder="MM/YY" maxLength={5} value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} /></div>
                  <div className="address-group"><label>CVV</label><input type="password" placeholder="•••" maxLength={4} value={cardCvv} onChange={e => setCardCvv(e.target.value)} /></div>
                </div>
                <div className="address-group"><label>Name on Card</label><input type="text" placeholder="e.g. Sai Kumar" value={cardName} onChange={e => setCardName(e.target.value)} /></div>
              </div>
            )}

            <button className="btn btn-primary btn-block" onClick={placeOrder}>Place Order</button>
          </aside>
        </div>
      </div>
    </main>
  );
}
