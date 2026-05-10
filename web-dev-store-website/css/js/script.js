const form = document.querySelector("form");
const submitButton = document.querySelector("button");
const navLinks = document.querySelectorAll(".nav a");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (form && submitButton) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    submitButton.innerText = "Sending...";
    submitButton.disabled = true;

    setTimeout(function () {
      submitButton.innerText = "Request Sent ✓";

      alert("Thank you! Your request has been sent.");

      form.reset();

      setTimeout(function () {
        submitButton.innerText = "Send Request";
        submitButton.disabled = false;
      }, 2500);
    }, 1200);
  });
}

navLinks.forEach(function (link) {
  if (link.href === window.location.href) {
    link.classList.add("active-link");
  }
});

if (menuToggle && nav) {
  menuToggle.addEventListener("click", function () {
    nav.classList.toggle("active");
  });
}