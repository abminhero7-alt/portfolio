const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".site-nav a");
const sections = [...document.querySelectorAll("main section[id]")];
const yearNode = document.getElementById("year");
const filterButtons = document.querySelectorAll(".filter-chip");
const projectCards = document.querySelectorAll(".project-card");
const assistantTrigger = document.querySelector(".assistant-trigger");
const assistantPanel = document.getElementById("ai-assistant");
const assistantClose = document.querySelector(".assistant-close");
const assistantThread = document.getElementById("assistant-thread");
const assistantForm = document.getElementById("assistant-form");
const assistantInput = document.getElementById("assistant-input");
const assistantClear = document.querySelector(".assistant-clear");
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

const assistantFacts = {
  intro:
    "Abrham Minbale is a full stack developer based in Ethiopia who builds practical software products with a strong backend mindset and a clear, human-centered interface style.",
  projects:
    "Abrham's highlighted work includes a Task Manager platform, a Field Service Management System, and CHAT US, a realtime messaging product with calls, encryption, themes, and multilingual support.",
  taskManager:
    "The Task Manager project is a full stack collaboration platform built with React, Vite, FastAPI, PostgreSQL, Redis, Celery, and JWT, with RBAC and a drag-and-drop Kanban workflow.",
  fieldService:
    "The Field Service Management System connects dispatching, work orders, technician flows, customer coordination, invoicing, and live map-based operations in one PHP and MySQL application.",
  chatUs:
    "CHAT US is a realtime communication platform built with Node.js, Express, Socket.io, SQLite3, WebRTC, JWT, and the Web Crypto API, covering messaging, calls, file sharing, themes, and admin controls.",
  skills:
    "Abrham works across Python, JavaScript, PHP, HTML, CSS, FastAPI, React, Express, Socket.io, REST APIs, JWT auth, PostgreSQL, MySQL, Redis, Celery, Docker, and responsive frontend implementation.",
  backend:
    "His backend strengths include API design, authentication, RBAC, database modeling, realtime events, session and token flows, and building maintainable systems for operational products.",
  frontend:
    "On the frontend, Abrham focuses on responsive UI, clear information flow, readable layouts, and interfaces that feel modern without becoming confusing or overloaded.",
  ai:
    "Abrham is growing into AI-powered product work and already has experience integrating OpenAI APIs and NLP-style features into broader application workflows.",
  services:
    "He offers full stack product development, frontend implementation, business system solutions, backend and API engineering, and product refresh work for existing applications.",
  career:
    "Abrham is looking for full stack product engineering work, especially backend-heavy platforms, business systems, modern web products, and AI-enhanced tools that solve real operational problems.",
  resume:
    "The resume section highlights hands-on work across web apps, APIs, operational platforms, authentication systems, realtime products, and ongoing growth in backend architecture and AI-powered software.",
  contact:
    "You can reach Abrham by email at yetnora1@gmail.com, by phone at +251 981 648 420, on Telegram at @posthinker, or through GitHub at github.com/yetnora1.",
  fallback:
    "I can help with questions about Abrham's projects, backend work, frontend skills, services, resume, and contact details. Try asking about the Task Manager, CHAT US, or the kind of work he is seeking."
};

const normalizeQuestion = (value) =>
  value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

const includesAny = (value, keywords) => keywords.some((keyword) => value.includes(keyword));

const buildAssistantReply = (question) => {
  const normalized = normalizeQuestion(question);
  const responseParts = [];

  if (!normalized) {
    return "Ask a question about Abrham's work, skills, services, or contact details and I'll give you a quick answer.";
  }

  if (includesAny(normalized, ["who is abrham", "tell me about", "about abrham", "about him", "background", "introduce"])) {
    responseParts.push(assistantFacts.intro);
  }

  if (includesAny(normalized, ["project", "projects", "portfolio", "built", "builds", "work samples"])) {
    responseParts.push(assistantFacts.projects);
  }

  if (includesAny(normalized, ["task manager", "kanban", "collaboration platform", "task platform"])) {
    responseParts.push(assistantFacts.taskManager);
  }

  if (includesAny(normalized, ["field service", "technician", "dispatch", "work order", "service management"])) {
    responseParts.push(assistantFacts.fieldService);
  }

  if (includesAny(normalized, ["chat us", "chat", "messaging", "socket", "realtime", "real time", "webrtc", "calls"])) {
    responseParts.push(assistantFacts.chatUs);
  }

  if (includesAny(normalized, ["skill", "skills", "stack", "technology", "technologies", "tools", "framework", "frameworks"])) {
    responseParts.push(assistantFacts.skills);
  }

  if (includesAny(normalized, ["backend", "api", "apis", "auth", "rbac", "database", "databases", "server"])) {
    responseParts.push(assistantFacts.backend);
  }

  if (includesAny(normalized, ["frontend", "ui", "ux", "design", "responsive", "interface", "interfaces"])) {
    responseParts.push(assistantFacts.frontend);
  }

  if (includesAny(normalized, ["ai", "openai", "nlp", "machine learning"])) {
    responseParts.push(assistantFacts.ai);
  }

  if (includesAny(normalized, ["service", "services", "freelance", "client", "business"])) {
    responseParts.push(assistantFacts.services);
  }

  if (includesAny(normalized, ["looking for", "career", "role", "job", "opportunity", "opportunities", "hire", "available"])) {
    responseParts.push(assistantFacts.career);
  }

  if (includesAny(normalized, ["resume", "cv", "experience"])) {
    responseParts.push(assistantFacts.resume);
  }

  if (includesAny(normalized, ["contact", "email", "phone", "telegram", "github", "reach"])) {
    responseParts.push(assistantFacts.contact);
  }

  const uniqueParts = [...new Set(responseParts)];
  return uniqueParts.length ? uniqueParts.join(" ") : assistantFacts.fallback;
};

const scrollAssistantToLatest = () => {
  if (assistantThread) {
    assistantThread.scrollTop = assistantThread.scrollHeight;
  }
};

const addAssistantMessage = (role, message) => {
  if (!assistantThread) return;

  const article = document.createElement("article");
  article.className = `assistant-message assistant-message-${role}`;

  const label = document.createElement("p");
  label.className = "assistant-message-label";
  label.textContent = role === "user" ? "You" : "Assistant";

  const body = document.createElement("p");
  body.textContent = message;

  article.append(label, body);
  assistantThread.append(article);
  scrollAssistantToLatest();
};

const resetAssistantConversation = () => {
  if (!assistantThread) return;

  assistantThread.innerHTML = "";
  addAssistantMessage(
    "bot",
    "Hi, I can answer questions about Abrham's background, projects, services, resume, and contact details."
  );
};

const openAssistant = () => {
  if (!assistantPanel || !assistantTrigger) return;
  assistantPanel.hidden = false;
  assistantTrigger.setAttribute("aria-expanded", "true");
  scrollAssistantToLatest();
  assistantInput?.focus();
};

const closeAssistant = () => {
  if (!assistantPanel || !assistantTrigger) return;
  assistantPanel.hidden = true;
  assistantTrigger.setAttribute("aria-expanded", "false");
  assistantTrigger.focus();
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
    if (question) {
      addAssistantMessage("user", question);
      addAssistantMessage("bot", buildAssistantReply(question));
    }
    openAssistant();
  });
});

if (assistantForm) {
  assistantForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const question = assistantInput?.value.trim();
    if (!question) return;

    addAssistantMessage("user", question);
    addAssistantMessage("bot", buildAssistantReply(question));

    if (assistantInput) {
      assistantInput.value = "";
      assistantInput.focus();
    }

    openAssistant();
  });
}

if (assistantInput) {
  assistantInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      assistantForm?.requestSubmit();
    }
  });
}

if (assistantClear) {
  assistantClear.addEventListener("click", () => {
    resetAssistantConversation();
    assistantInput?.focus();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && assistantPanel && !assistantPanel.hidden) {
    closeAssistant();
  }
});

resetAssistantConversation();
