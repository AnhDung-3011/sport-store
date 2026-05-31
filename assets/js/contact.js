function showContactError(inputId, errorId, message) {
  document.getElementById(errorId).innerHTML = message;
  document.getElementById(inputId).focus();
}

function validateContact() {
  var name = document.getElementById("contact-name").value.trim();
  var email = document.getElementById("contact-email").value.trim();
  var topic = document.getElementById("contact-topic").value;
  var message = document.getElementById("contact-message").value.trim();

  document.querySelectorAll(".contact-form-box .error").forEach(function (error) {
    error.innerHTML = "";
  });

  if (name === "") {
    showContactError("contact-name", "contact-name-error", "Vui lòng nhập họ và tên.");
    return false;
  }

  if (email === "") {
    showContactError("contact-email", "contact-email-error", "Vui lòng nhập email.");
    return false;
  }

  if (topic === "") {
    showContactError("contact-topic", "contact-topic-error", "Vui lòng chọn chủ đề hỗ trợ.");
    return false;
  }

  if (message.length < 10) {
    showContactError("contact-message", "contact-message-error", "Nội dung cần có ít nhất 10 ký tự.");
    return false;
  }

  showNotification("Gửi yêu cầu thành công", "Chúng tôi đã nhận được thông tin và sẽ phản hồi trong thời gian sớm nhất.", "success");
  document.contactForm.reset();
  return false;
}
