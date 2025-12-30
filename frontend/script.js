const projects = [
  {
    title: "Sales Forecasting Suite",
    summary: "Feature engineering + ML models + FastAPI serving + Grafana monitoring for retail sales.",
    tags: ["Python", "ML", "FastAPI", "MLOps", "Grafana"],
    link: "https://github.com/example/sales-forecasting-suite"
  },
  {
    title: "Customer 360 Platform",
    summary: "Event ingestion, identity stitching, deduplication, and clean REST APIs powering personalization.",
    tags: ["Node.js", "PostgreSQL", "Redis", "Kafka"],
    link: "https://github.com/example/customer-360-platform"
  },
  {
    title: "Marketing Analytics Dashboard",
    summary: "ROI, cohort retention, funnel analytics with interactive D3 charts and SQL models.",
    tags: ["React", "D3.js", "SQL", "ETL"],
    link: "https://github.com/example/marketing-analytics-dashboard"
  },
  {
    title: "Smart Support Bot",
    summary: "LLM + embeddings + RAG over product docs with safety guardrails and usage analytics.",
    tags: ["LLM", "Embeddings", "Node.js", "RAG"],
    link: "https://github.com/example/smart-support-bot"
  },
  {
    title: "Ops Observability Kit",
    summary: "End-to-end observability with traces, logs, metrics, and alerts for microservices.",
    tags: ["Node.js", "OpenTelemetry", "Grafana", "Prometheus"],
    link: "https://github.com/example/ops-observability-kit"
  }
];

const services = [
  {
    title: "Data & ML",
    desc: "Forecasting, churn, lead scoring, experimentation, MLOps.",
    points: ["Feature stores", "Model APIs", "Monitoring dashboards"]
  },
  {
    title: "Backend & APIs",
    desc: "Node/Express REST, auth, caching, queues, integrations.",
    points: ["PostgreSQL/Redis", "Clean architecture", "Scalable hosting"]
  },
  {
    title: "Dashboards",
    desc: "Product analytics, marketing ROI, exec summaries, self-serve views.",
    points: ["D3/Chart", "SQL modeling", "Role-based access"]
  },
  {
    title: "Chatbots & RAG",
    desc: "LLM assistants with vector search over docs, logs, and FAQs.",
    points: ["Embeddings", "Eval & guardrails", "Analytics on usage"]
  }
];

const timeline = [
  { year: "2025", role: "Lead Data & Full-Stack", text: "Built LLM assistant + analytics, reduced support load 25%." },
  { year: "2024", role: "Senior Data Scientist", text: "Forecasting suite that improved inventory turns by 12%." },
  { year: "2023", role: "Full-Stack Engineer", text: "Customer 360 APIs powering personalization across channels." },
  { year: "2022", role: "Data Engineer", text: "Real-time pipelines with CDC + dedup for multi-source events." }
];

const achievements = [
  { metric: "↑ 15% conversion", detail: "Optimized funnels using uplift models and targeted messaging." },
  { metric: "↓ 20% infra cost", detail: "Caching + efficient queries; right-sized services." },
  { metric: "99.9% uptime", detail: "Hardening APIs with monitoring, alerts, and circuit breakers." },
  { metric: "T90 → T30 min", detail: "Faster experimentation cycle with automated pipelines." }
];

const stats = [
  { label: "Projects delivered", value: "30+" },
  { label: "APIs shipped", value: "50+" },
  { label: "Dashboards built", value: "25+" },
  { label: "Data pipelines", value: "40+" }
];

const faq = [
  { q: "How do we start?", a: "Quick intro call, define goals, then a short proposal with scope and timeline." },
  { q: "What about timelines?", a: "Typical MVP in 2-4 weeks; faster if specs and data are ready." },
  { q: "Do you handle deployment?", a: "Yes. CI/CD, containers, monitoring, and handover documentation." },
  { q: "Can you join part-time?", a: "Yes—fractional data+engineering engagements are available." }
];

const testimonials = [
  { quote: "Mohsin ships fast and understands the business context.", author: "PM, SaaS" },
  { quote: "Data to decision-making pipeline was clean and observable.", author: "Founder, D2C" },
  { quote: "APIs were reliable, documented, and easy to integrate.", author: "Tech Lead, Fintech" }
];

const blogItems = [
  { title: "Designing ML APIs that don’t break", link: "https://medium.com", tag: "ML" },
  { title: "From SQL to insights: modeling patterns", link: "https://medium.com", tag: "Analytics" },
  { title: "Ship LLM features safely", link: "https://medium.com", tag: "LLM" }
];

function renderProjects() {
  const container = document.getElementById("projectCards");
  container.innerHTML = projects
    .map(
      (p) => `
        <div class="card project-card">
          <h4>${p.title}</h4>
          <p>${p.summary}</p>
          <div class="tags">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="cta-row">
            <a class="btn ghost" href="${p.link}" target="_blank">View</a>
          </div>
        </div>
      `
    )
    .join("");
}

function renderServices() {
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = services
    .map(
      (s) => `
        <div class="card service-card">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
          <ul class="service-points">
            ${s.points.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      `
    )
    .join("");
}

function renderTimeline() {
  const grid = document.getElementById("timeline");
  grid.innerHTML = timeline
    .map(
      (t) => `
        <div class="card timeline-card">
          <div class="eyebrow">${t.year}</div>
          <h4>${t.role}</h4>
          <p>${t.text}</p>
        </div>
      `
    )
    .join("");
}

function renderAchievements() {
  const grid = document.getElementById("achievementsGrid");
  grid.innerHTML = achievements
    .map(
      (a) => `
        <div class="card achievement-card">
          <strong>${a.metric}</strong>
          <p>${a.detail}</p>
        </div>
      `
    )
    .join("");
}

function renderStats() {
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = stats
    .map(
      (s) => `
        <div class="card stat-card">
          <strong>${s.value}</strong>
          <p>${s.label}</p>
        </div>
      `
    )
    .join("");
}

function renderFaq() {
  const list = document.getElementById("faqList");
  list.innerHTML = faq
    .map(
      (f) => `
        <details class="faq-item">
          <summary>${f.q}</summary>
          <p>${f.a}</p>
        </details>
      `
    )
    .join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testimonialsGrid");
  grid.innerHTML = testimonials
    .map(
      (t) => `
        <div class="card testimonial-card">
          <blockquote>“${t.quote}”</blockquote>
          <div class="author">— ${t.author}</div>
        </div>
      `
    )
    .join("");
}

function renderBlog() {
  const grid = document.getElementById("blogGrid");
  grid.innerHTML = blogItems
    .map(
      (b) => `
        <div class="card project-card">
          <div class="eyebrow">${b.tag}</div>
          <h4>${b.title}</h4>
          <div class="cta-row">
            <a class="btn ghost" target="_blank" href="${b.link}">Read</a>
          </div>
        </div>
      `
    )
    .join("");
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    const status = document.getElementById("formStatus");
    if (status) status.textContent = `Copied: ${text}`;
  });
}

function initCopyButtons() {
  const phoneBtn = document.getElementById("copyPhone");
  const emailBtn = document.getElementById("copyEmail");
  if (phoneBtn) phoneBtn.addEventListener("click", () => copyToClipboard("9105996713"));
  if (emailBtn) emailBtn.addEventListener("click", () => copyToClipboard("mm9105996713@gmail.com"));
}

function initForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Sending...";
    const data = Object.fromEntries(new FormData(form).entries());

    if (!document.getElementById("humanCheck").checked) {
      status.textContent = "Please confirm you are human.";
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Request failed");
      status.textContent = "Message sent. I'll reply soon!";
      form.reset();
    } catch (err) {
      status.textContent = "Could not send right now. Please call or WhatsApp.";
    }
  });
}

function initTheme() {
  const btn = document.getElementById("themeToggle");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const saved = localStorage.getItem("theme");
  const initial = saved || (prefersLight ? "light" : "dark");
  document.body.classList.toggle("light", initial === "light");
  if (btn) {
    btn.textContent = initial === "light" ? "🌞" : "🌙";
    btn.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light");
      localStorage.setItem("theme", isLight ? "light" : "dark");
      btn.textContent = isLight ? "🌞" : "🌙";
    });
  }
}

function applyLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = el.dataset[lang];
    if (text) el.textContent = text;
  });
}

function initLanguage() {
  const btn = document.getElementById("langToggle");
  if (!btn) return;
  let current = localStorage.getItem("lang") || "en";
  applyLanguage(current);
  btn.addEventListener("click", () => {
    current = current === "en" ? "hi" : "en";
    localStorage.setItem("lang", current);
    applyLanguage(current);
    btn.textContent = current === "en" ? "EN/HI" : "HI/EN";
  });
}

renderProjects();
renderServices();
renderTimeline();
renderAchievements();
renderTestimonials();
renderBlog();
renderStats();
renderFaq();
initCopyButtons();
initForm();
initTheme();
initLanguage();

