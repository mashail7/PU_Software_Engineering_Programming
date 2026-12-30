const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
if (contactForm && formMessage) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fullName = document.getElementById("fullName").value.trim();
    const message = document.getElementById("message").value.trim();
    if (fullName === "" || message.length < 10) {
      formMessage.style.color = "#b91c1c";
      formMessage.textContent = "Моля, попълнете коректно името и съобщението (поне 10 символа).";
      return;
    }
    formMessage.style.color = "#2d6a4f";
    formMessage.textContent = "Благодарим ви! Вашето запитване беше изпратено успешно.";
    contactForm.reset();
  });
}
