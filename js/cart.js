function initCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const itemsTotalEl = document.getElementById('items-total');
  const grandTotalEl = document.getElementById('grand-total');
  const placeOrderBtn = document.getElementById('place-order');

  const addressEl = document.getElementById('delivery-address');
  const lastOrder = JSON.parse(localStorage.getItem('chittiLastOrder') || 'null');
  if (lastOrder?.address && addressEl) {
    addressEl.value = lastOrder.address;
  }

  const render = () => {
    const cart = getCart();
    cartItemsContainer.innerHTML = '';

    if (!cart.length) {
      cartItemsContainer.innerHTML = `<div class="card" style="padding:2rem; text-align:center;"><p>Your cart is empty. Visit the menu to add something delicious.</p></div>`;
      itemsTotalEl.textContent = '₹0';
      grandTotalEl.textContent = '₹0';
      placeOrderBtn.disabled = true;
      return;
    }

    placeOrderBtn.disabled = false;

    cart.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'cart-item';
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-details">
          <div>
            <h3 class="cart-item-title">${item.name}</h3>
            <div class="cart-item-meta">
              <span class="label ${item.type === 'Veg' ? 'label-veg' : 'label-nonveg'}">${item.type}</span>
              <span>₹${item.price}</span>
            </div>
            <div class="quantity-controls">
              <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
            </div>
          </div>
          <div>
            <span class="price" style="font-size:1.1rem; font-weight:700">${formatPrice(item.price * item.quantity)}</span>
          </div>
        </div>
      `;

      cartItemsContainer.appendChild(card);
    });

    const itemsTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = 30;
    const grand = itemsTotal + (cart.length ? delivery : 0);

    itemsTotalEl.textContent = formatPrice(itemsTotal);
    grandTotalEl.textContent = formatPrice(grand);
  };

  cartItemsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button || !button.dataset.id) return;

    const cart = getCart();
    const id = button.dataset.id;
    const action = button.dataset.action;

    const item = cart.find((i) => i.id === id);
    if (!item) return;

    if (action === 'increase') {
      item.quantity += 1;
    } else if (action === 'decrease') {
      item.quantity = Math.max(0, item.quantity - 1);
    }

    const newCart = cart.filter((i) => i.quantity > 0);
    setCart(newCart);
    render();
  });

  // Toggle payment detail fields
  const paymentSelect = document.getElementById('payment-method');
  const upiDetails = document.getElementById('upi-details');
  const cardDetails = document.getElementById('card-details');

  paymentSelect?.addEventListener('change', () => {
    const method = paymentSelect.value;
    upiDetails.style.display = method === 'upi' ? 'block' : 'none';
    cardDetails.style.display = method === 'card' ? 'block' : 'none';
  });

  placeOrderBtn.addEventListener('click', () => {
    const currentCart = getCart();
    if (!currentCart.length) return;

    const houseNo = document.getElementById('delivery-house')?.value.trim() || '';
    const colony = document.getElementById('delivery-colony')?.value.trim() || '';
    const landmark = document.getElementById('delivery-landmark')?.value.trim() || '';
    const contact = document.getElementById('delivery-contact')?.value.trim() || '';
    const paymentMethod = paymentSelect?.value || 'cod';

    if (!houseNo) {
      showNotification('Please enter your House / Flat number.', 'error');
      document.getElementById('delivery-house')?.focus();
      return;
    }
    if (!colony) {
      showNotification('Please enter your Colony / Area.', 'error');
      document.getElementById('delivery-colony')?.focus();
      return;
    }
    if (!contact) {
      showNotification('Please enter your contact number.', 'error');
      document.getElementById('delivery-contact')?.focus();
      return;
    }

    // Validate UPI
    if (paymentMethod === 'upi') {
      const upiId = document.getElementById('upi-id')?.value.trim() || '';
      if (!upiId) {
        showNotification('Please enter your UPI ID.', 'error');
        document.getElementById('upi-id')?.focus();
        return;
      }
    }

    // Validate Card
    if (paymentMethod === 'card') {
      const cardNum = document.getElementById('card-number')?.value.trim() || '';
      const cardExpiry = document.getElementById('card-expiry')?.value.trim() || '';
      const cardCvv = document.getElementById('card-cvv')?.value.trim() || '';
      const cardName = document.getElementById('card-name')?.value.trim() || '';
      if (!cardNum || cardNum.replace(/\s/g, '').length < 13) {
        showNotification('Please enter a valid card number.', 'error');
        document.getElementById('card-number')?.focus();
        return;
      }
      if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        showNotification('Please enter expiry in MM/YY format.', 'error');
        document.getElementById('card-expiry')?.focus();
        return;
      }
      if (!cardCvv || cardCvv.length < 3) {
        showNotification('Please enter a valid CVV.', 'error');
        document.getElementById('card-cvv')?.focus();
        return;
      }
      if (!cardName) {
        showNotification('Please enter the name on your card.', 'error');
        document.getElementById('card-name')?.focus();
        return;
      }
    }

    const address = [houseNo, colony, landmark].filter(Boolean).join(', ');

    localStorage.setItem('chittiLastOrder', JSON.stringify({
      items: currentCart,
      placedAt: Date.now(),
      total: currentCart.reduce((sum, item) => sum + item.quantity * item.price, 0) + 30,
      address,
      contact,
      paymentMethod,
    }));

    localStorage.setItem('chittiOrderStatus', 'placed');
    setCart([]);
    showNotification('🎉 Order placed successfully!', 'success');
    setTimeout(() => { window.location.href = 'orders.html'; }, 1500);
  });

  render();
}

window.addEventListener('DOMContentLoaded', initCart);
