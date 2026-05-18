const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const accordion = document.querySelector("[data-accordion]");
const form = document.querySelector("[data-form]");
const formMessage = document.querySelector("[data-form-message]");
const modal = document.querySelector("[data-modal]");
const modalText = document.querySelector("[data-modal-text]");

const stories = {
  "student-1":
    "Алина пришла без опыта в дизайне, но уже после модуля с wireframe смогла объяснить структуру своего лендинга и собрать кликабельный прототип.",
  "student-2":
    "Максим работал во фронтенде и хотел лучше понимать пользователей. После курса он стал увереннее обсуждать UX-решения с командой.",
  "student-3":
    "Наталья проходила курс вечером после работы. Чек-листы и короткие задания помогли ей стабильно двигаться к финальному кейсу.",
};

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

accordion?.addEventListener("click", (event) => {
  const item = event.target.closest(".accordion-item");
  if (!item) return;

  accordion.querySelectorAll(".accordion-item").forEach((button) => {
    const isCurrent = button === item;
    button.classList.toggle("is-open", isCurrent);
    button.setAttribute("aria-expanded", String(isCurrent));
  });
});

document.querySelectorAll("[data-modal-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-modal-open");
    modalText.textContent = stories[key] ?? "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", () => closeModal());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal?.hidden) {
    closeModal();
  }
});

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  formMessage.classList.remove("is-error");

  if (name.length < 2) {
    formMessage.textContent = "Введите имя минимум из двух символов.";
    formMessage.classList.add("is-error");
    return;
  }

  if (!isEmailValid) {
    formMessage.textContent = "Введите корректный email.";
    formMessage.classList.add("is-error");
    return;
  }

  form.reset();
  formMessage.textContent = "Заявка отправлена. Мы пришлем детали курса на почту.";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
