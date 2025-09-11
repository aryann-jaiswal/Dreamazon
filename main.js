let cartCount = 0;
let totalPrice = 0;

function addToCart(price) {
  cartCount++;
  totalPrice += price
  document.getElementById('cart-count').innerText = cartCount;
  document.getElementById('total-bill').innerText = totalPrice;
}

function removeFromCart(price) {
    if (cartCount > 0 && totalPrice - price >= 0) {
        cartCount--;
        totalPrice -= price
    }
    document.getElementById('cart-count').innerText = cartCount;
    document.getElementById('total-bill').innerText = totalPrice;
}

function checkout() {
    alert("Oops! Dreams cannot be bought 😜");
}

function alreadyBought() {
    alert("Oops! You have already bought this dream 😄")
}

function toggleProfile() {
    const panel = document.getElementById('profile-panel');
    panel.style.display = (panel.style.display === 'block') ? 'none' : 'block';
}