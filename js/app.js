function renderProductCard(product, category) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-image" aria-hidden="true">${product.emoji}</div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <p class="price">${formatPrice(product.price)}</p>
      <p class="desc">${product.desc}</p>
      <button type="button" class="btn-add" data-id="${product.id}">Add to Cart</button>
    </div>
  `;
  card.querySelector('.btn-add').addEventListener('click', () => {
    addToCart(product, category);
  });
  return card;
}

function initShop() {
  ['women', 'men', 'kids'].forEach((category) => {
    const grid = document.getElementById(`grid-${category}`);
    if (!grid || !PRODUCTS[category]) return;
    PRODUCTS[category].forEach((product) => {
      grid.appendChild(renderProductCard(product, category));
    });
  });
}

document.addEventListener('DOMContentLoaded', initShop);
