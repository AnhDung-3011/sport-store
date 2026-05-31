function showError(inputId, errorId, message) {
  var input = document.getElementById(inputId);
  document.getElementById(errorId).innerHTML = message;
  input.className = "input-error";
  input.focus();
}

function validateLogin() {
  var email = document.getElementById("login-email").value.trim();
  var password = document.getElementById("login-password").value;

  document.getElementById("login-email-error").innerHTML = "";
  document.getElementById("login-password-error").innerHTML = "";
  document.getElementById("login-email").className = "";
  document.getElementById("login-password").className = "";

  if (email === "") {
    showError("login-email", "login-email-error", "Vui lòng nhập email.");
    return false;
  }

  if (password === "") {
    showError("login-password", "login-password-error", "Vui lòng nhập mật khẩu.");
    return false;
  }

  showNotification("Đăng nhập thành công", "Chào mừng bạn quay trở lại Sport Store.", "success");
  return false;
}

function validateRegister() {
  var fullname = document.getElementById("register-name").value.trim();
  var email = document.getElementById("register-email").value.trim();
  var phone = document.getElementById("register-phone").value.trim();
  var password = document.getElementById("register-password").value;
  var confirmPassword = document.getElementById("register-confirm").value;
  var policy = document.getElementById("agree-policy");

  [
    "register-name-error",
    "register-email-error",
    "register-phone-error",
    "register-password-error",
    "register-confirm-error",
    "register-policy-error"
  ].forEach(function (errorId) {
    document.getElementById(errorId).innerHTML = "";
  });

  document.querySelectorAll("form[name='registerForm'] input").forEach(function (input) {
    input.className = "";
  });

  if (fullname === "") {
    showError("register-name", "register-name-error", "Vui lòng nhập họ và tên.");
    return false;
  }

  if (email === "") {
    showError("register-email", "register-email-error", "Vui lòng nhập email.");
    return false;
  }

  if (phone === "" || isNaN(phone) || phone.length < 10) {
    showError("register-phone", "register-phone-error", "Số điện thoại phải có ít nhất 10 chữ số.");
    return false;
  }

  if (password.length < 6) {
    showError("register-password", "register-password-error", "Mật khẩu phải có ít nhất 6 ký tự.");
    return false;
  }

  if (confirmPassword !== password) {
    showError("register-confirm", "register-confirm-error", "Mật khẩu xác nhận chưa khớp.");
    return false;
  }

  if (!policy.checked) {
    document.getElementById("register-policy-error").innerHTML = "Bạn cần đồng ý với chính sách bảo mật.";
    policy.focus();
    return false;
  }

  showNotification("Đăng ký thành công", "Tài khoản của bạn đã được tạo. Bạn có thể đăng nhập ngay bây giờ.", "success");
  return false;
}
