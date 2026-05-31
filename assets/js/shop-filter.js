var categoryNames = {
  shoes: "Giày thể thao",
  clothing: "Trang phục tập luyện",
  gym: "Dụng cụ thể hình",
  accessories: "Phụ kiện & bảo hộ"
};

function filterProductsByCategory() {
  var params = new URLSearchParams(window.location.search);
  var category = params.get("category");
  var products = document.querySelectorAll(".product-grid .product-card");
  var visibleCount = 0;

  products.forEach(function (product) {
    var isVisible = !category || product.getAttribute("data-category") === category;
    product.style.display = isVisible ? "block" : "none";
    if (isVisible) visibleCount++;
  });

  if (categoryNames[category]) {
    document.getElementById("shop-title").innerHTML = categoryNames[category];
  }

  document.getElementById("product-count").innerHTML = "Hiển thị " + visibleCount + " sản phẩm";
}

function sortProducts() {
  var sortValue = document.getElementById("sort-products").value;
  var productGrid = document.querySelector(".product-grid");
  var products = Array.from(productGrid.querySelectorAll(".product-card"));

  products.sort(function (firstProduct, secondProduct) {
    if (sortValue === "low-to-high") {
      return Number(firstProduct.getAttribute("data-price")) - Number(secondProduct.getAttribute("data-price"));
    }

    if (sortValue === "high-to-low") {
      return Number(secondProduct.getAttribute("data-price")) - Number(firstProduct.getAttribute("data-price"));
    }

    return Number(firstProduct.getAttribute("data-order")) - Number(secondProduct.getAttribute("data-order"));
  });

  products.forEach(function (product) {
    productGrid.appendChild(product);
  });
}

function setupProductSorting() {
  document.getElementById("sort-products").onchange = sortProducts;
}

window.addEventListener("load", filterProductsByCategory);
window.addEventListener("load", setupProductSorting);
