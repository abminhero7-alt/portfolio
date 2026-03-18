const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".site-nav a");
const sections = [...document.querySelectorAll("main section[id]")];
const yearNode = document.getElementById("year");
const filterButtons = document.querySelectorAll(".filter-chip");
const projectCards = document.querySelectorAll(".project-card");
const assistantTrigger = document.querySelector(".assistant-trigger");
const assistantPanel = document.getElementById("ai-assistant");
const assistantClose = document.querySelector(".assistant-close");
const assistantResponse = document.getElementById("assistant-response");
const promptChips = document.querySelectorAll(".prompt-chip");

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 50, 220)}ms`;
  revealObserver.observe(item);
});

const setActiveLink = () => {
  const marker = window.scrollY + window.innerHeight * 0.28;

  sections.forEach((section) => {
    const active =
      marker >= section.offsetTop &&
      marker < section.offsetTop + section.offsetHeight;

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${section.id}`;
      link.classList.toggle("active", active && matches);
    });
  });
};

setActiveLink();
window.addEventListener("scroll", setActiveLink, { passive: true });

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((chip) => chip.classList.toggle("is-active", chip === button));

    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(" ");
      const visible = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

const assistantAnswers = {
  "Tell me about Abrham":
    "Abrham Minbale is a full stack developer based in Ethiopia who enjoys building practical software systems with clean interfaces, dependable backend logic, and a strong focus on usability.",
  "What projects has Abrham built?":
    "Abrham has built a Task Manager platform, a Field Service Management System, and CHAT US, a realtime messaging application with calls, encryption, themes, and multilingual support.",
  "What skills does Abrham have?":
    "Abrham works across Python, JavaScript, PHP, FastAPI, React, Express, REST APIs, authentication systems, realtime architecture, PostgreSQL, MySQL, Redis, and modern responsive frontend development.",
  "What kind of work is Abrham looking for?":
    "Abrham is interested in full stack product work, backend-heavy application development, business systems, modern web platforms, and AI-powered software experiences."
};

const openAssistant = () => {
  if (!assistantPanel || !assistantTrigger) return;
  assistantPanel.hidden = false;
  assistantTrigger.setAttribute("aria-expanded", "true");
};

const closeAssistant = () => {
  if (!assistantPanel || !assistantTrigger) return;
  assistantPanel.hidden = true;
  assistantTrigger.setAttribute("aria-expanded", "false");
};

if (assistantTrigger) {
  assistantTrigger.addEventListener("click", () => {
    if (assistantPanel?.hidden) {
      openAssistant();
    } else {
      closeAssistant();
    }
  });
}

if (assistantClose) {
  assistantClose.addEventListener("click", closeAssistant);
}

promptChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const question = chip.dataset.question;
    if (assistantResponse && question) {
      assistantResponse.textContent =
        assistantAnswers[question] || "I can answer questions about Abrham's skills, projects, and career focus.";
    }
    openAssistant();
  });
});
