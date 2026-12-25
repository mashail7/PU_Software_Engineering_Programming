function setFieldState(field, isValid) {
  field.classList.toggle("is-valid", isValid);
  field.classList.toggle("is-invalid", !isValid);
}

const form = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");

if (message && charCount) {
  message.addEventListener("input", function () {
    charCount.textContent = message.value.length;
  });
}

if (form) {
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const topic = document.getElementById("topic");
  const consent = document.getElementById("consent");
  const successAlert = document.getElementById("formSuccess");
  const fields = [fullName, email, topic, message, consent];

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const validName = fullName.value.trim().length >= 2;
    const validEmail = email.value.includes("@") && email.value.includes(".") && email.checkValidity();
    const validTopic = topic.value !== "";
    const validMessage = message.value.trim().length >= 10;
    const validConsent = consent.checked;

    setFieldState(fullName, validName);
    setFieldState(email, validEmail);
    setFieldState(topic, validTopic);
    setFieldState(message, validMessage);
    setFieldState(consent, validConsent);

    if (validName && validEmail && validTopic && validMessage && validConsent) {
      form.reset();
      fields.forEach(function (field) { field.classList.remove("is-valid"); });
      charCount.textContent = "0";
      successAlert.classList.remove("d-none");
    } else {
      successAlert.classList.add("d-none");
    }
  });

  form.addEventListener("reset", function () {
    fields.forEach(function (field) { field.classList.remove("is-valid", "is-invalid"); });
    charCount.textContent = "0";
    successAlert.classList.add("d-none");
  });
}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", function () {
    backToTop.classList.toggle("show", window.scrollY > 300);
  });
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
