function renderBill() {
  const raw = sessionStorage.getItem('lastOrder');
  const container = document.getElementById('invoice-content');

  if (!raw) {
    container.innerHTML = `
      <p style="text-align:center;padding:3rem;">No order found. <a href="index.html">Start shopping</a></p>
    `;
    return;
  }

  const order = JSON.parse(raw);
  const date = new Date(order.date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const rows = order.items
    .map(
      (item, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${item.emoji} ${item.name}<br><small style="opacity:0.6;text-transform:capitalize;">${item.category}</small></td>
      <td class="text-right">${item.qty}</td>
      <td class="text-right">${formatPrice(item.price)}</td>
      <td class="text-right">${formatPrice(item.price * item.qty)}</td>
    </tr>
  `
    )
    .join('');

  const paymentLabel =
    order.paymentMethod === 'online'
      ? `Online — Card ending ${order.paymentDetail.last4}`
      : 'Offline — Cash on Delivery';

  const paymentClass = order.paymentMethod === 'online' ? 'online' : 'offline';

  container.innerHTML = `
    <div class="invoice-header">
      <div class="invoice-brand">
        <h1>Elegance Dress</h1>
        <p>123 Fashion Street, Mumbai 400001<br>contact@elegancedress.com</p>
      </div>
      <div class="invoice-meta">
        <p class="bill-no">${order.billNo}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Status:</strong> Paid</p>
      </div>
    </div>

    <div class="invoice-parties">
      <div>
        <h3>Bill To</h3>
        <p><strong>${order.customer.name}</strong></p>
        <p>${order.customer.address}</p>
        <p>${order.customer.city} — ${order.customer.pincode}</p>
        <p>${order.customer.phone}</p>
        <p>${order.customer.email || '—'}</p>
      </div>
      <div>
        <h3>Ship To</h3>
        <p>Same as billing address</p>
      </div>
    </div>

    <table class="invoice-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Item</th>
          <th class="text-right">Qty</th>
          <th class="text-right">Rate</th>
          <th class="text-right">Amount</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="invoice-totals">
      <div class="row"><span>Subtotal</span><span>${formatPrice(order.subtotal)}</span></div>
      <div class="row"><span>Tax (5%)</span><span>${formatPrice(order.tax)}</span></div>
      <div class="row"><span>Shipping</span><span>${formatPrice(order.shipping)}</span></div>
      <div class="row grand"><span>Grand Total</span><span>${formatPrice(order.total)}</span></div>
    </div>

    <span class="payment-badge ${paymentClass}">${paymentLabel}</span>

    <div class="invoice-footer">
      <p>Thank you for shopping with Elegance Dress Shop!</p>
      <p>This is a computer-generated bill. For returns, contact us within 7 days.</p>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderBill();
  document.getElementById('btn-print')?.addEventListener('click', () => window.print());
  document.getElementById('btn-home')?.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
});
