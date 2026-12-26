const form = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");
const successAlert = document.getElementById("formSuccess");
const backToTop = document.getElementById("backToTop");

if (message && charCount) {
  message.addEventListener("input", function () {
    charCount.textContent = message.value.length;
  });
}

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

if (backToTop) {
  backToTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
}
