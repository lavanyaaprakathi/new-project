function renderOrderSummary() {
  const list = document.getElementById('order-summary');
  const cart = getCart();

  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const { subtotal, tax, shipping, total } = getCartTotals();

  list.innerHTML = cart
    .map(
      (item) =>
        `<li><span>${item.name} × ${item.qty}</span><span>${formatPrice(item.price * item.qty)}</span></li>`
    )
    .join('');

  document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('summary-tax').textContent = formatPrice(tax);
  document.getElementById('summary-shipping').textContent = formatPrice(shipping);
  document.getElementById('summary-total').textContent = formatPrice(total);
}

function togglePaymentFields() {
  const method = document.querySelector('input[name="payment"]:checked')?.value;
  const onlineFields = document.getElementById('online-fields');
  const offlineNote = document.getElementById('offline-note');

  onlineFields?.classList.toggle('visible', method === 'online');
  offlineNote?.classList.toggle('visible', method === 'offline');
}

function generateBillNo() {
  return 'ED-' + Date.now().toString(36).toUpperCase().slice(-8);
}

function handleCheckout(e) {
  e.preventDefault();

  const cart = getCart();
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }

  const form = e.target;
  const paymentMethod = form.payment.value;
  const customer = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    address: form.address.value.trim(),
    city: form.city.value.trim(),
    pincode: form.pincode.value.trim(),
  };

  if (!customer.name || !customer.phone || !customer.address) {
    alert('Please fill in all required fields.');
    return;
  }

  if (paymentMethod === 'online') {
    const card = form.cardNumber.value.replace(/\s/g, '');
    if (card.length < 16) {
      alert('Please enter a valid 16-digit card number.');
      return;
    }
  }

  const { subtotal, tax, shipping, total } = getCartTotals();

  const order = {
    billNo: generateBillNo(),
    date: new Date().toISOString(),
    customer,
    items: [...cart],
    paymentMethod,
    paymentDetail:
      paymentMethod === 'online'
        ? { type: 'Card', last4: form.cardNumber.value.slice(-4) }
        : { type: 'Cash on Delivery' },
    subtotal,
    tax,
    shipping,
    total,
  };

  sessionStorage.setItem('lastOrder', JSON.stringify(order));
  clearCart();
  window.location.href = 'bill.html';
}

document.addEventListener('DOMContentLoaded', () => {
  renderOrderSummary();

  document.querySelectorAll('input[name="payment"]').forEach((radio) => {
    radio.addEventListener('change', togglePaymentFields);
  });

  togglePaymentFields();
  document.getElementById('checkout-form')?.addEventListener('submit', handleCheckout);
});
