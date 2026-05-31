var products = [
  {
    id: 1, code: "AR-2026", name: "Giày chạy bộ Air Runner", discount: 20,
    oldPrice: 1590000, price: 1290000, reviews: 18, sold: 126,
    icon: "fa-futbol-o", background: "#457b9d", brand: "Sport Store",
    type: "Giày chạy bộ", material: "Vải lưới, cao su", color: "Xanh đậm",
    sizes: "39, 40, 41, 42, 43",
    images: [
      "../assets/images/products/Giay_chay_bo_Air_Runner_hinh_chinh.webp",
      "../assets/images/products/Giay_chay_bo_Air_Runner_goc_nhin_ben_trai.webp",
      "../assets/images/products/Giay_chay_bo_Air_Runner_goc_nhin_ben_phai.webp",
      "../assets/images/products/Giay_chay_bo_Air_Runner_goc_nhin_ben_tren.webp"
    ],
    short: "Mẫu giày chạy bộ nhẹ, thoáng khí và êm chân. Phù hợp cho việc chạy bộ hằng ngày, tập luyện tại phòng gym hoặc sử dụng trong các hoạt động ngoài trời.",
    description: "Giày Air Runner được thiết kế dành cho người yêu thích vận động. Phần thân giày sử dụng chất liệu vải lưới giúp lưu thông không khí tốt. Đế giày có độ đàn hồi, hỗ trợ giảm lực tác động khi bàn chân tiếp xúc với mặt đất."
  },
  {
    id: 2, code: "TD-05", name: "Tạ đơn bọc cao su", discount: 15,
    oldPrice: 159000, price: 129000, reviews: 12, sold: 95,
    icon: "fa-bicycle", background: "#6b9080", brand: "Sport Store",
    type: "Dụng cụ thể hình", material: "Lõi gang, cao su", color: "Ngẫu nhiên",
    sizes: "1kg, 2kg, 3kg, 4kg, 5kg",
    images: [
      "../assets/images/products/Ta_don_boc_cao_su_hinh_chinh.png",
      "../assets/images/products/Ta_don_boc_cao_su_hinh_1.png",
      "../assets/images/products/Ta_don_boc_cao_su_hinh_2.png",
      "../assets/images/products/Ta_don_boc_cao_su_hinh_3.png"
    ],
    variantPrices: {
      "1kg": { oldPrice: 159000, price: 129000 },
      "2kg": { oldPrice: 209000, price: 179000 },
      "3kg": { oldPrice: 269000, price: 229000 },
      "4kg": { oldPrice: 329000, price: 279000 },
      "5kg": { oldPrice: 390000, price: 329000 }
    },
    short: "Tạ đơn bọc cao su phù hợp tập luyện tại nhà hoặc phòng gym. Bạn có thể chọn khối lượng từ 1kg đến 5kg theo nhu cầu. Lớp cao su bên ngoài giúp cầm chắc tay và hạn chế trầy xước mặt sàn.",
    description: "Sản phẩm có lõi gang chắc chắn và được bọc cao su bên ngoài. Thiết kế nhỏ gọn giúp người dùng luyện tập nhiều nhóm cơ như tay, vai và ngực."
  },
  {
    id: 3, code: "YG-01", name: "Thảm yoga chống trượt", discount: 22,
    oldPrice: 450000, price: 349000, reviews: 25, sold: 168,
    icon: "fa-heartbeat", background: "#9c89b8", brand: "Sport Store",
    type: "Dụng cụ yoga", material: "TPE đàn hồi", color: "Xanh navy",
    sizes: "183 x 61cm",
    images: [
      "../assets/images/products/Tham_yoga_chong_truot_hinh_chinh.png",
      "../assets/images/products/Tham_yoga_chong_truot_hinh_1.png",
      "../assets/images/products/Tham_yoga_chong_truot_hinh_2.png",
      "../assets/images/products/Tham_yoga_chong_truot_hinh_3.png"
    ],
    short: "Thảm yoga êm, nhẹ và có bề mặt chống trượt. Phù hợp với các bài tập yoga, plank và giãn cơ.",
    description: "Thảm yoga sử dụng chất liệu TPE có độ đàn hồi tốt. Bề mặt tạo ma sát giúp người dùng giữ tư thế ổn định, đồng thời dễ cuộn gọn sau khi tập."
  },
  {
    id: 4, code: "BL-02", name: "Balo thể thao năng động", discount: 12,
    oldPrice: 690000, price: 599000, reviews: 10, sold: 72,
    icon: "fa-shopping-bag", background: "#d68c45", brand: "Sport Store",
    type: "Balo và túi xách", material: "Vải polyester", color: "Đen",
    sizes: "56 x 25 x 28cm",
    images: [
      "../assets/images/products/Balo_the_thao_nang_dong_hinh_chinh.jpg",
      "../assets/images/products/Balo_the_thao_nang_dong_hinh_1.jpg",
      "../assets/images/products/Balo_the_thao_nang_dong_hinh_2.jpg",
      "../assets/images/products/Balo_the_thao_nang_dong_hinh_3.jpg"
    ],
    short: "Balo thể thao nhiều ngăn, tiện lợi khi đi tập hoặc đi học. Chất liệu bền và dễ vệ sinh.",
    description: "Balo có ngăn chính rộng, ngăn phụ phía trước và túi lưới đựng bình nước. Quai đeo có lớp đệm giúp tạo cảm giác thoải mái khi di chuyển."
  },
  {
    id: 5, code: "AT-03", name: "Áo tập gym thoáng khí", discount: 18,
    oldPrice: 390000, price: 319000, reviews: 15, sold: 134,
    icon: "fa-star", background: "#d68c45", brand: "Sport Store",
    type: "Trang phục tập luyện", material: "Polyester co giãn", color: "Xám Shark",
    sizes: "S, M, L, XL",
    images: [
      "../assets/images/products/Ao_tap_gym_thoang_khi_hinh_chinh.avif",
      "../assets/images/products/Ao_tap_gym_thoang_khi_hinh_1.avif",
      "../assets/images/products/Ao_tap_gym_thoang_khi_hinh_2.avif",
      "../assets/images/products/Ao_tap_gym_thoang_khi_hinh_3.avif"
    ],
    short: "Áo tập gym thoáng khí, co giãn và nhanh khô. Kiểu dáng thể thao phù hợp nhiều hoạt động vận động.",
    description: "Áo được may từ vải polyester co giãn, hỗ trợ thoát mồ hôi tốt. Đường may gọn và form áo vừa vặn giúp người dùng thoải mái khi tập luyện."
  },
  {
    id: 6, code: "DKL-01", name: "Dây kháng lực tập luyện", discount: 25,
    oldPrice: 250000, price: 189000, reviews: 20, sold: 201,
    icon: "fa-link", background: "#6b9080", brand: "Sport Store",
    type: "Dụng cụ thể hình", material: "100% cao su", color: "Xanh lá, xanh dương, vàng, hồng",
    sizes: "Xanh lá, Xanh dương, Vàng, Hồng",
    specificationSize: "2080 * 4.5 * 13mm",
    optionLabel: "Chọn màu sắc:",
    images: [
      "../assets/images/products/Day-khang-luc-tap_luyen_hinh_chinh.webp",
      "../assets/images/products/Day-khang-luc-tap_luyen_hinh_1.webp",
      "../assets/images/products/Day-khang-luc-tap_luyen_hinh_2.webp",
      "../assets/images/products/Day-khang-luc-tap_luyen_hinh_3.webp"
    ],
    short: "Dây kháng lực hỗ trợ tập chân, tay và mông tại nhà. Sản phẩm có độ dãn 15 - 30 LBS, gọn nhẹ và dễ mang theo khi di chuyển.",
    description: "- Độ dãn: 15 - 30 LBS<br>- Màu: xanh lá, xanh dương, vàng, hồng<br>- Kích thước: 2080 * 4.5 * 13mm<br>- Chất liệu: 100% cao su"
  },
  {
    id: 7, code: "SJ-2026", name: "Giày bóng rổ Street Jump", discount: 16,
    oldPrice: 1890000, price: 1590000, reviews: 9, sold: 61,
    icon: "fa-dribbble", background: "#457b9d", brand: "Sport Store",
    type: "Giày bóng rổ", material: "Da tổng hợp, cao su", color: "Xanh vàng",
    sizes: "40, 41, 42, 43, 44",
    images: [
      "../assets/images/products/Giay_bong_ro_street_jump_hinh_chinh.webp",
      "../assets/images/products/Giay_bong_ro_street_jump_hinh_1.webp",
      "../assets/images/products/Giay_bong_ro_street_jump_hinh_2.webp",
      "../assets/images/products/Giay_bong_ro_street_jump_hinh_3.webp"
    ],
    short: "Giày bóng rổ cổ vừa với đế bám tốt, hỗ trợ di chuyển linh hoạt và ổn định trên sân.",
    description: "Street Jump có đế cao su với các rãnh tạo ma sát và phần cổ giày ôm chân. Kiểu dáng khỏe khoắn phù hợp tập luyện và thi đấu phong trào."
  },
  {
    id: 8, code: "BN-750", name: "Bình nước thể thao 750ml", discount: 14,
    oldPrice: 220000, price: 189000, reviews: 16, sold: 183,
    icon: "fa-tint", background: "#9c89b8", brand: "Sport Store",
    type: "Phụ kiện thể thao", material: "Nhựa an toàn", color: "Mint, Xanh Đại Dương, Cam",
    sizes: "Mint, Xanh Đại Dương, Cam",
    specificationSize: "750ml",
    optionLabel: "Chọn màu sắc:",
    images: [
      "../assets/images/products/Binh_nuoc_the_thao_750ml_hinh_chinh.webp",
      "../assets/images/products/Binh_nuoc_the_thao_750ml_hinh_1.webp",
      "../assets/images/products/Binh_nuoc_the_thao_750ml_hinh_2.webp"
    ],
    short: "Bình nước dung tích 750ml, thiết kế gọn nhẹ và dễ mang theo trong các buổi tập.",
    description: "Bình nước sử dụng chất liệu nhựa an toàn, có nắp kín và quai xách tiện lợi. Dung tích 750ml phù hợp cho việc tập gym, chạy bộ hoặc đạp xe."
  }
];

function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

function showProductDetail() {
  var params = new URLSearchParams(window.location.search);
  var productId = Number(params.get("id")) || 1;
  var product = products.find(function (item) {
    return item.id === productId;
  }) || products[0];

  document.title = "Sport Store - " + product.name;
  document.getElementById("breadcrumb-name").innerHTML = product.name;
  document.getElementById("product-code").innerHTML = product.code;
  document.getElementById("product-name").innerHTML = product.name;
  document.getElementById("discount").innerHTML = "-" + product.discount + "%";
  document.getElementById("review-count").innerHTML = product.reviews + " đánh giá";
  document.getElementById("sold-count").innerHTML = "Đã bán: " + product.sold;
  updateProductPrice(product, product.oldPrice, product.price);
  document.getElementById("short-description").innerHTML = product.short;
  document.getElementById("long-description").innerHTML = product.description;
  document.getElementById("brand").innerHTML = product.brand;
  document.getElementById("product-type").innerHTML = product.type;
  document.getElementById("material").innerHTML = product.material;
  document.getElementById("color").innerHTML = product.color;
  document.getElementById("sizes").innerHTML = product.specificationSize || product.sizes;
  document.getElementById("option-label").innerHTML = product.optionLabel || "Chọn kích thước:";
  document.getElementById("product-icon").className = "fa " + product.icon;
  document.getElementById("main-product-image").style.backgroundColor = product.images ? "#f4f5f5" : product.background;
  var productPhoto = document.getElementById("product-photo");
  productPhoto.style.display = product.images ? "block" : "none";
  document.getElementById("product-icon").style.display = product.images ? "none" : "block";
  if (product.images) {
    productPhoto.src = product.images[0];
    productPhoto.alt = product.name;
  }
  document.getElementById("size-options").innerHTML = product.sizes.split(", ").map(function (size, index) {
    var checked = index === 0 ? " checked" : "";
    return '<label><input type="radio" name="size" value="' + size + '"' + checked + '> <span>' + size + '</span></label>';
  }).join("");
  document.querySelectorAll("#size-options input").forEach(function (input) {
    input.onchange = function () {
      if (product.variantPrices && product.variantPrices[input.value]) {
        var variant = product.variantPrices[input.value];
        updateProductPrice(product, variant.oldPrice, variant.price);
      }
    };
  });
  document.querySelectorAll(".thumbnail").forEach(function (thumbnail, index) {
    var photo = thumbnail.querySelector(".thumbnail-photo");
    var icon = thumbnail.querySelector("i");
    thumbnail.style.display = !product.images || product.images[index] ? "flex" : "none";
    icon.className = "fa " + product.icon;
    photo.style.display = product.images ? "block" : "none";
    icon.style.display = product.images ? "none" : "block";
    if (product.images) {
      photo.src = product.images[index];
      photo.alt = product.name + " - " + (index + 1);
    }
  });

  var imageViews = [
    { caption: "Hình chính sản phẩm", brightness: "100%", scale: "1" },
    { caption: "Góc nhìn bên trái", brightness: "88%", scale: "0.9" },
    { caption: "Góc nhìn bên phải", brightness: "115%", scale: "1.08" },
    { caption: "Góc nhìn bên trên", brightness: "74%", scale: "1.18" }
  ];

  document.querySelectorAll(".thumbnail").forEach(function (thumbnail) {
    thumbnail.onclick = function () {
      var view = imageViews[Number(thumbnail.getAttribute("data-view"))];

      document.querySelectorAll(".thumbnail").forEach(function (item) {
        item.classList.remove("active");
      });

      thumbnail.classList.add("active");
      if (product.images) {
        productPhoto.src = product.images[Number(thumbnail.getAttribute("data-view"))];
      } else {
        document.getElementById("main-product-image").style.filter = "brightness(" + view.brightness + ")";
        document.getElementById("product-icon").style.transform = "scale(" + view.scale + ")";
      }
    };
  });

  document.getElementById("order-form").onsubmit = function () {
    var quantity = Number(document.getElementById("quantity").value);
    addToCart(product.id, quantity);
    return false;
  };
}

function updateProductPrice(product, oldPrice, price) {
  document.getElementById("old-price").innerHTML = formatPrice(oldPrice);
  document.getElementById("sale-price").innerHTML = formatPrice(price);
  document.getElementById("saving").innerHTML = "Tiết kiệm " + formatPrice(oldPrice - price);
}

window.onload = showProductDetail;
