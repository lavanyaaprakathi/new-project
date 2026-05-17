function renderCartPage() {
  const container = document.getElementById('cart-content');
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Your cart is empty. Browse our dress collections!</p>
        <a href="index.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
    return;
  }

  const { subtotal, tax, shipping, total } = getCartTotals();

  const rows = cart
    .map(
      (item) => `
    <tr>
      <td data-label="Product">
        <span class="cart-item-name">${item.emoji} ${item.name}</span>
        <div class="cart-item-cat">${item.category}</div>
      </td>
      <td data-label="Price">${formatPrice(item.price)}</td>
      <td data-label="Qty">
        <div class="qty-controls">
          <button type="button" aria-label="Decrease" data-action="dec" data-id="${item.id}">−</button>
          <span>${item.qty}</span>
          <button type="button" aria-label="Increase" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </td>
      <td data-label="Total">${formatPrice(item.price * item.qty)}</td>
      <td data-label="Action">
        <button type="button" class="btn-remove" data-action="remove" data-id="${item.id}">Remove</button>
      </td>
    </tr>
  `
    )
    .join('');

  container.innerHTML = `
    <div class="cart-table-wrap">
      <table class="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="cart-summary">
      <div>
        <span class="total-label">Subtotal: ${formatPrice(subtotal)}</span>
        <span style="display:block;opacity:0.7;font-size:0.9rem;">Tax (5%): ${formatPrice(tax)} · Shipping: ${formatPrice(shipping)}</span>
        <span class="total-amount">Total: ${formatPrice(total)}</span>
      </div>
      <div class="cart-actions">
        <a href="index.html" class="btn btn-outline">Continue Shopping</a>
        <a href="checkout.html" class="btn btn-primary">Proceed to Payment</a>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (btn.dataset.action === 'inc') updateQty(id, 1);
      else if (btn.dataset.action === 'dec') updateQty(id, -1);
      else if (btn.dataset.action === 'remove') removeFromCart(id);
      renderCartPage();
    });
  });
}

document.addEventListener('DOMContentLoaded', renderCartPage);
