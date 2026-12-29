document.addEventListener("DOMContentLoaded", function () {
  // 1. Мобилно меню (хамбургер бутон)
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    function closeMenu() {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Отвори менюто");
    }

    navToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Затвори менюто" : "Отвори менюто");
    });

    const navLinks = mainNav.querySelectorAll(".nav-link");
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 2. Бутон за връщане в началото на страницата
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    function updateBackToTop() {
      if (window.scrollY > 300) {
        backToTop.classList.add("is-visible");
      } else {
        backToTop.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Филтър на маршрутите по трудност (trails.html)
  const filterContainer = document.getElementById("trailFilters");
  const trailsGrid = document.getElementById("trailsGrid");
  const trailCount = document.getElementById("trailCount");

  if (filterContainer && trailsGrid && trailCount) {
    const filterButtons = filterContainer.querySelectorAll(".filter-btn");
    const trailCards = trailsGrid.querySelectorAll(".trail-card");

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selected = button.getAttribute("data-filter");
        let visibleCount = 0;

        filterButtons.forEach(function (btn) {
          const isCurrent = btn === button;
          btn.classList.toggle("is-active", isCurrent);
          btn.setAttribute("aria-pressed", String(isCurrent));
        });

        trailCards.forEach(function (card) {
          const difficulty = card.getAttribute("data-difficulty");
          const shouldShow = selected === "all" || difficulty === selected;
          card.hidden = !shouldShow;
          if (shouldShow) {
            visibleCount += 1;
          }
        });

        trailCount.textContent = "Показани маршрути: " + visibleCount + " от " + trailCards.length;
      });
    });
  }

  // 4. Чеклист „Какво да сложа в раницата“ (trails.html)
  const backpackList = document.getElementById("backpackList");
  const backpackCount = document.getElementById("backpackCount");
  const backpackProgress = document.getElementById("backpackProgress");
  const backpackDone = document.getElementById("backpackDone");
  const resetBackpack = document.getElementById("resetBackpack");

  if (backpackList && backpackCount && backpackProgress && backpackDone) {
    const checkboxes = backpackList.querySelectorAll(".backpack-check");

    function updateBackpack() {
      const total = checkboxes.length;
      let checked = 0;

      checkboxes.forEach(function (box) {
        if (box.checked) {
          checked += 1;
        }
      });

      const percent = total > 0 ? Math.round((checked / total) * 100) : 0;
      backpackCount.textContent = checked + " от " + total;
      backpackProgress.style.width = percent + "%";
      backpackProgress.classList.toggle("is-complete", checked === total && total > 0);
      backpackDone.hidden = !(checked === total && total > 0);
    }

    checkboxes.forEach(function (box) {
      box.addEventListener("change", updateBackpack);
    });

    if (resetBackpack) {
      resetBackpack.addEventListener("click", function () {
        checkboxes.forEach(function (box) {
          box.checked = false;
        });
        updateBackpack();
      });
    }

    updateBackpack();
  }

  // 5. Модален прозорец за снимките (gallery.html)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const galleryTriggers = document.querySelectorAll(".gallery-trigger");

  if (lightbox && lightboxImg && lightboxCaption && lightboxClose && galleryTriggers.length > 0) {
    let lastFocused = null;

    function openLightbox(trigger) {
      const img = trigger.querySelector("img");
      const fullSrc = trigger.getAttribute("data-full");
      const caption = trigger.getAttribute("data-caption") || "";

      lastFocused = trigger;
      lightboxImg.src = fullSrc || (img ? img.src : "");
      lightboxImg.alt = img ? img.alt : caption;
      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused) {
        lastFocused.focus();
        lastFocused = null;
      }
    }

    galleryTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(trigger);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  // 6. Валидация на контактната форма (contact.html)
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const experience = document.getElementById("experience");
    const message = document.getElementById("message");
    const consent = document.getElementById("consent");
    const charCount = document.getElementById("charCount");
    const formSuccess = document.getElementById("formSuccess");

    const errorFields = {
      fullName: document.getElementById("fullNameError"),
      email: document.getElementById("emailError"),
      experience: document.getElementById("experienceError"),
      message: document.getElementById("messageError"),
      consent: document.getElementById("consentError")
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function showFieldResult(input, errorBox, errorText) {
      if (!input || !errorBox) {
        return;
      }

      if (errorText) {
        errorBox.textContent = errorText;
        input.setAttribute("aria-invalid", "true");
        if (input.type !== "checkbox") {
          input.classList.add("is-invalid");
          input.classList.remove("is-valid");
        }
      } else {
        errorBox.textContent = "";
        input.removeAttribute("aria-invalid");
        if (input.type !== "checkbox") {
          input.classList.remove("is-invalid");
          input.classList.add("is-valid");
        }
      }
    }

    function resetValidationUI() {
      [fullName, email, experience, message, consent].forEach(function (field) {
        if (field) {
          field.classList.remove("is-invalid", "is-valid");
          field.removeAttribute("aria-invalid");
        }
      });

      Object.keys(errorFields).forEach(function (key) {
        if (errorFields[key]) {
          errorFields[key].textContent = "";
        }
      });
    }

    if (message && charCount) {
      message.addEventListener("input", function () {
        charCount.textContent = String(message.value.length);
      });
    }

    const trackedFields = [
      { el: fullName, box: errorFields.fullName, eventName: "input" },
      { el: email, box: errorFields.email, eventName: "input" },
      { el: experience, box: errorFields.experience, eventName: "change" },
      { el: message, box: errorFields.message, eventName: "input" },
      { el: consent, box: errorFields.consent, eventName: "change" }
    ];

    trackedFields.forEach(function (item) {
      if (item.el && item.box) {
        item.el.addEventListener(item.eventName, function () {
          item.box.textContent = "";
          item.el.classList.remove("is-invalid");
          item.el.removeAttribute("aria-invalid");
        });
      }
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let firstErrorField = null;
      const nameValue = fullName ? fullName.value.trim() : "";
      const emailValue = email ? email.value.trim() : "";
      const expValue = experience ? experience.value : "";
      const messageValue = message ? message.value.trim() : "";
      const hasConsent = consent ? consent.checked : false;

      if (formSuccess) {
        formSuccess.hidden = true;
      }

      if (nameValue.length < 2) {
        showFieldResult(fullName, errorFields.fullName, "Моля, въведете име (поне 2 символа).");
        firstErrorField = firstErrorField || fullName;
      } else {
        showFieldResult(fullName, errorFields.fullName, "");
      }

      if (!emailRegex.test(emailValue)) {
        showFieldResult(email, errorFields.email, "Моля, въведете валиден имейл адрес (напр. name@example.com).");
        firstErrorField = firstErrorField || email;
      } else {
        showFieldResult(email, errorFields.email, "");
      }

      if (!expValue) {
        showFieldResult(experience, errorFields.experience, "Моля, изберете вашето ниво на опит.");
        firstErrorField = firstErrorField || experience;
      } else {
        showFieldResult(experience, errorFields.experience, "");
      }

      if (messageValue.length < 10) {
        showFieldResult(message, errorFields.message, "Съобщението трябва да съдържа минимум 10 символа.");
        firstErrorField = firstErrorField || message;
      } else {
        showFieldResult(message, errorFields.message, "");
      }

      if (!hasConsent) {
        showFieldResult(consent, errorFields.consent, "Трябва да потвърдите съгласието си преди изпращане.");
        firstErrorField = firstErrorField || consent;
      } else {
        showFieldResult(consent, errorFields.consent, "");
      }

      if (firstErrorField) {
        firstErrorField.focus();
        return;
      }

      contactForm.reset();
      resetValidationUI();
      if (charCount) {
        charCount.textContent = "0";
      }
      if (formSuccess) {
        formSuccess.textContent = "Благодарим ви, " + nameValue + "! Вашето запитване беше прието успешно. Ще ви отговорим на посочения имейл.";
        formSuccess.hidden = false;
      }
    });

    contactForm.addEventListener("reset", function () {
      resetValidationUI();
      if (charCount) {
        charCount.textContent = "0";
      }
      if (formSuccess) {
        formSuccess.hidden = true;
      }
    });
  }
});
