function showNotification(title, message, type) {
  var oldNotification = document.querySelector(".notification");
  if (oldNotification) oldNotification.remove();

  var icon = "fa-check-circle";
  if (type === "warning") icon = "fa-exclamation-circle";
  if (type === "error") icon = "fa-times-circle";

  var notification = document.createElement("div");
  notification.className = "notification " + (type || "success");
  notification.innerHTML =
    '<i class="fa ' + icon + '" aria-hidden="true"></i>' +
    '<div class="notification-content">' +
      "<strong>" + title + "</strong>" +
      "<span>" + message + "</span>" +
    "</div>" +
    '<button type="button" aria-label="Đóng thông báo">&times;</button>';

  notification.querySelector("button").onclick = function () {
    notification.remove();
  };

  document.body.appendChild(notification);

  setTimeout(function () {
    if (notification.parentNode) notification.remove();
  }, 3500);
}
