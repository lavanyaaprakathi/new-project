const PRODUCTS = {
  women: [
    { id: 'w1', name: 'Floral Maxi Dress', price: 2499, emoji: '👗', desc: 'Flowing chiffon with delicate floral print.' },
    { id: 'w2', name: 'Evening Gown', price: 5499, emoji: '✨', desc: 'Satin finish for special occasions.' },
    { id: 'w3', name: 'Casual A-Line Dress', price: 1899, emoji: '🌸', desc: 'Comfortable cotton blend for everyday wear.' },
    { id: 'w4', name: 'Wrap Midi Dress', price: 2199, emoji: '💐', desc: 'Adjustable wrap style, office to dinner.' },
  ],
  men: [
    { id: 'm1', name: 'Silk Kurta Set', price: 3299, emoji: '🥻', desc: 'Premium silk with matching churidar.' },
    { id: 'm2', name: 'Wedding Sherwani', price: 8999, emoji: '👔', desc: 'Embroidered sherwani with stole.' },
    { id: 'm3', name: 'Linen Formal Kurta', price: 1999, emoji: '🧵', desc: 'Breathable linen for summer events.' },
    { id: 'm4', name: 'Indo-Western Coat', price: 4599, emoji: '🎩', desc: 'Fusion style long coat dress.' },
  ],
  kids: [
    { id: 'k1', name: 'Princess Party Dress', price: 1299, emoji: '👸', desc: 'Tulle layers with sparkle details.' },
    { id: 'k2', name: 'Boys Festive Kurta', price: 999, emoji: '🎉', desc: 'Colorful kurta for festivals.' },
    { id: 'k3', name: 'Casual Frock', price: 699, emoji: '🌈', desc: 'Soft cotton for playtime.' },
    { id: 'k4', name: 'Birthday Outfit Set', price: 1599, emoji: '🎂', desc: 'Matching top and skirt set.' },
  ],
};

const TAX_RATE = 0.05;
const SHIPPING_FLAT = 99;

function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}
