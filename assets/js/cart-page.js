var cartProducts = [
  { id: 1, name: "Giày chạy bộ Air Runner", price: 1290000, icon: "fa-futbol-o", background: "#457b9d", image: "../assets/images/products/Giay_chay_bo_Air_Runner_hinh_chinh.webp" },
  { id: 2, name: "Tạ đơn bọc cao su", price: 129000, icon: "fa-bicycle", background: "#6b9080", image: "../assets/images/products/Ta_don_boc_cao_su_hinh_1.png" },
  { id: 3, name: "Thảm yoga chống trượt", price: 349000, icon: "fa-heartbeat", background: "#9c89b8", image: "../assets/images/products/Tham_yoga_chong_truot_hinh_chinh.png" },
  { id: 4, name: "Balo thể thao năng động", price: 599000, icon: "fa-shopping-bag", background: "#d68c45", image: "../assets/images/products/Balo_the_thao_nang_dong_hinh_chinh.jpg" },
  { id: 5, name: "Áo tập gym thoáng khí", price: 319000, icon: "fa-star", background: "#d68c45", image: "../assets/images/products/Ao_tap_gym_thoang_khi_hinh_chinh.avif" },
  { id: 6, name: "Dây kháng lực tập luyện", price: 189000, icon: "fa-link", background: "#6b9080", image: "../assets/images/products/Day-khang-luc-tap_luyen_hinh_chinh.webp" },
  { id: 7, name: "Giày bóng rổ Street Jump", price: 1590000, icon: "fa-dribbble", background: "#457b9d", image: "../assets/images/products/Giay_bong_ro_street_jump_hinh_chinh.webp" },
  { id: 8, name: "Bình nước thể thao 750ml", price: 189000, icon: "fa-tint", background: "#9c89b8", image: "../assets/images/products/Binh_nuoc_the_thao_750ml_hinh_chinh.webp" }
];

function formatMoney(number) {
  return number.toLocaleString("vi-VN") + "đ";
}

function changeQuantity(productId, number) {
  var cart = getCart();
  var item = cart.find(function (product) {
    return product.id === productId;
  });

  if (!item) return;
  item.quantity = Number(number);

  if (item.quantity < 1) {
    removeItem(productId);
    return;
  }

  saveCart(cart);
  renderCart();
}

function removeItem(productId) {
  var cart = getCart().filter(function (item) {
    return item.id !== productId;
  });
  saveCart(cart);
  renderCart();
}

function renderCart() {
  var cart = getCart();
  var itemContainer = document.getElementById("cart-items");
  var emptyCart = document.getElementById("empty-cart");
  var subtotal = 0;

  if (cart.length === 0) {
    itemContainer.innerHTML = "";
    emptyCart.style.display = "block";
  } else {
    emptyCart.style.display = "none";
    itemContainer.innerHTML = cart.map(function (item) {
      var product = cartProducts.find(function (entry) {
        return entry.id === item.id;
      });

      if (!product) return "";
      var itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      var productImage = product.image
        ? '<img src="' + product.image + '" alt="' + product.name + '">'
        : '<i class="fa ' + product.icon + '"></i>';

      return '<div class="cart-item">' +
        '<a class="cart-product" href="product-detail.html?id=' + product.id + '">' +
          '<span class="cart-image" style="background-color:' + product.background + '">' + productImage + '</span>' +
          '<b>' + product.name + '</b>' +
        '</a>' +
        '<span>' + formatMoney(product.price) + '</span>' +
        '<input type="number" min="1" max="10" value="' + item.quantity + '" oninput="changeQuantity(' + product.id + ', this.value)">' +
        '<strong>' + formatMoney(itemTotal) + '</strong>' +
        '<button type="button" onclick="removeItem(' + product.id + ')" title="Xóa sản phẩm"><i class="fa fa-trash"></i></button>' +
      '</div>';
    }).join("");
  }

  var shipping = subtotal === 0 || subtotal >= 500000 ? 0 : 30000;
  document.getElementById("subtotal").innerHTML = formatMoney(subtotal);
  document.getElementById("shipping").innerHTML = shipping === 0 ? "Miễn phí" : formatMoney(shipping);
  document.getElementById("total").innerHTML = formatMoney(subtotal + shipping);
  updateCartNumber();
}

function checkout() {
  if (getCart().length === 0) {
    showNotification("Chưa thể thanh toán", "Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi thanh toán.", "warning");
  }
}

window.addEventListener("load", renderCart);
