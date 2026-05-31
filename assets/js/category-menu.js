function setupCategoryMenu() {
  var toggles = document.querySelectorAll(".category-toggle");

  toggles.forEach(function (toggle) {
    toggle.onclick = function (event) {
      event.preventDefault();
      var dropdown = toggle.nextElementSibling;
      dropdown.classList.toggle("show");
    };
  });

  document.onclick = function (event) {
    if (!event.target.closest(".category-menu")) {
      document.querySelectorAll(".category-dropdown").forEach(function (dropdown) {
        dropdown.classList.remove("show");
      });
    }
  };
}

window.addEventListener("load", setupCategoryMenu);
