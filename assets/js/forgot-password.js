function sendResetPassword() {
  var email = document.getElementById("forgot-email").value.trim();
  var error = document.getElementById("forgot-email-error");
  error.innerHTML = "";

  if (email === "") {
    error.innerHTML = "Vui lòng nhập email đã đăng ký.";
    document.getElementById("forgot-email").focus();
    return false;
  }

  showNotification("Đã gửi hướng dẫn", "Vui lòng kiểm tra email để đặt lại mật khẩu.", "success");
  return false;
}
