var CART_KEY = "sport-store-cart";

function getCart() {
  var cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartNumber();
}

function addToCart(productId, quantity) {
  var cart = getCart();
  var number = Number(quantity) || 1;
  var item = cart.find(function (product) {
    return product.id === productId;
  });

  if (item) {
    item.quantity += number;
  } else {
    cart.push({ id: productId, quantity: number });
  }

  saveCart(cart);
  showNotification("Thêm vào giỏ hàng thành công", "Sản phẩm đã được cập nhật trong giỏ hàng của bạn.", "success");
}

function updateCartNumber() {
  var number = getCart().reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  document.querySelectorAll(".cart-number").forEach(function (badge) {
    badge.innerHTML = number;
  });
}

window.addEventListener("load", updateCartNumber);
