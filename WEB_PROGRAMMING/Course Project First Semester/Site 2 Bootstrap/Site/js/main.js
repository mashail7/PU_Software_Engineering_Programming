const form = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");
const successAlert = document.getElementById("formSuccess");
const backToTop = document.getElementById("backToTop");

// Следи броя на символите в полето за съобщение
if (message && charCount) {
  message.addEventListener("input", function () {
    charCount.textContent = message.value.length;
  });
}

// Валидира форм-а
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      successAlert.classList.add("d-none");
      return;
    }
    form.reset();
    form.classList.remove("was-validated");
    charCount.textContent = "0";
    successAlert.classList.remove("d-none");
  });
  form.addEventListener("reset", function () {
    form.classList.remove("was-validated");
    charCount.textContent = "0";
    successAlert.classList.add("d-none");
  });
}

// Следи дали присъства бутон backToTop, видимостта при скрол и клика
if (backToTop) {
  const toggleBackToTop = function () {
    if (window.scrollY > 300) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }
  };

  toggleBackToTop();
  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  backToTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
}
