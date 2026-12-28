/**
 * Projects Data & Rendering
 * Mohamed Mohamed Salah - Portfolio
 */

const projectsData = [
  {
    id: "cms",
    image: "assets/projects/cms.webp",
    imageAlt: "CMS doctor directory and appointment calendar with available times",
    title: "Clinic Management System (CMS)",
    category: "fullstack",
    company: "DivenAI",
    duration: "May 2025 – Jul 2025",
    badge: "Healthcare",
    badgeType: "primary",
    summary:
      "An end-to-end healthcare platform connecting Patients, Doctors, and Administrators with full appointment scheduling, diagnosis tracking, and medical record management.",
    technologies: [
      "Flutter",
      ".NET",
      "C#",
      "SQL Server",
      "REST APIs",
      "Swagger",
      "Entity Framework Core",
      "JWT / RBAC",
    ],
    metrics: [
      { label: "Database Schema", value: "Relational" },
      { label: "REST Endpoints", value: "REST" },
      { label: "Role Workflows", value: "3 User Roles" },
      { label: "API Validation", value: "Swagger" },
    ],
    highlights: [
      "Designed the complete relational database architecture from scratch with normalized SQL tables.",
      "Implemented robust PK/FK relationships covering patients, doctors, appointments, diagnoses, medications, and medical records.",
      "Engineered cross-platform Flutter frontend ensuring 60 FPS smooth interactions and clean role-based dashboards.",
      "Developed high-performance ASP.NET Core backend with Entity Framework Core and role-based access control (RBAC).",
      "Implemented RESTful API endpoints for secure authentication, doctor schedule management, real-time booking, and patient records.",
      "Thoroughly tested and validated all API contracts using Postman test suites.",
    ],
    architectureDetails: {
      frontend: "Flutter (Dart) with Clean Architecture and BLoC State Management",
      backend: "ASP.NET Core Web API with C#, Dependency Injection, and Repository Pattern",
      database: "Microsoft SQL Server with normalized relational tables and EF Core Migrations",
      security:
        "OAuth 2.0 / JWT Authentication with strict Role-Based Access Control (Admin, Doctor, Patient)",
    },
    github: null,
    live: null,
  },
  {
    id: "alarmus",
    image: "assets/projects/alarmus.webp",
    imageAlt: "Alarmus group list and shared alarms with individual switches",
    title: "Alarmus — Collaborative Alarms",
    category: "mobile",
    company: "DivenAI",
    duration: "Jan 2025 – Feb 2025",
    badge: "Real-time / Utility",
    badgeType: "primary",
    summary:
      "Real-time notification-based collaborative alarm application allowing groups to coordinate schedules and wake-up alerts simultaneously.",
    technologies: [
      "Flutter",
      ".NET",
      "REST APIs",
      "Swagger",
      "Firebase Cloud Messaging",
      "Push Notifications",
    ],
    metrics: [
      { label: "Delivery", value: "Push" },
      { label: "Access", value: "Group roles" },
      { label: "Swagger APIs", value: "REST" },
      { label: "Client Stack", value: "Flutter Mobile" },
    ],
    highlights: [
      "Built a real-time, notification-based alarm app supporting group creation and member management.",
      "Enabled group owners/moderators to trigger simultaneous notifications across all group members.",
      "Integrated Flutter frontend with a .NET backend via Swagger-documented endpoints for streamlined communication.",
    ],
    architectureDetails: {
      frontend: "Flutter cross-platform application with custom alarm background services and push listeners",
      backend: "ASP.NET Core backend coordinating group triggers and device token registries",
      notifications:
        "Firebase Cloud Messaging (FCM) & local scheduled notifications with high-priority channels",
      apiDoc: "OpenAPI / Swagger documentation for seamless API contract testing",
    },
    github: null,
    live: null,
  },
  {
    id: "manetho",
    image: "assets/projects/manetho.webp",
    imageAlt: "Manetho camera and English translation of an Egyptian inscription",
    title: "Manetho — Hieroglyphic Translation",
    category: "ai",
    company: "Graduation Project",
    duration: "May 2024 – Jun 2024",
    badge: "Graduation Project • A+",
    badgeType: "success",
    summary:
      "My graduation project, awarded an A+ degree. An intelligent Flutter mobile application leveraging dual AI models (Computer Vision + NLP) to detect, segment, and translate ancient Egyptian hieroglyphic symbols into modern text.",
    technologies: ["Flutter", "AI / Deep Learning", "Computer Vision", "NLP", "REST APIs", "Dart"],
    metrics: [
      { label: "Recognition", value: "Vision" },
      { label: "Translation", value: "NLP" },
      { label: "Graduation Award", value: "2nd Place" },
      { label: "AI Models", value: "2 Pipelines" },
    ],
    highlights: [
      "Awarded 2nd Place Overall in a university-wide graduation project evaluation conducted under ITI supervision across Computer Science and Engineering faculties.",
      "Developed an AI-powered mobile app that translates ancient Egyptian hieroglyphs into readable text by integrating computer vision and NLP models.",
    ],
    architectureDetails: {
      frontend:
        "Flutter camera capture interface with real-time bounding box overlays and translation history",
      aiPipeline:
        "Custom Computer Vision detector paired with NLP translation model deployed via RESTful backend services",
      integration:
        "Asynchronous HTTP/Dio streaming client handling image payloads and structured JSON response decoding",
    },
    github: "https://github.com/MohamedMSalah/Manetho-ui",
    live: "https://drive.google.com/file/d/1N49T9pdcN28onWsco0vkZUEUgJy_c_99/view?usp=drivesdk",
  },
  {
    id: "yalla-5roga",
    image: "assets/projects/yalla-5roga-meetup.webp",
    imageAlt: "Yalla 5roga showing Smart Meet routes across Cairo and a confirmed café outing",
    demo: {
      landscape: "assets/projects/yalla-5roga-landscape.mp4",
      vertical: "assets/projects/yalla-5roga-vertical.mp4",
      portraitPoster: "assets/projects/yalla-5roga-portrait.webp",
      duration: "1:09",
    },
    title: "Yalla 5roga — Social Outing Planner",
    category: "fullstack",
    company: "Independent Project",
    duration: "Ongoing",
    badge: "Live",
    badgeType: "success",
    summary:
      "I built the Flutter app and deployed its Node.js backend on Oracle Cloud. Friends can compare venues, vote and plan outings in a shared chat. The app is live but isn’t yet available on Google Play.",
    overview:
      "I developed the Flutter app and its backend using Node.js, TypeScript and Express. I deployed the backend on Oracle Cloud, where I run the API, PostgreSQL with PostGIS and the Valhalla routing engine. The app is live but isn’t yet available on Google Play.",
    technologies: [
      "Flutter",
      "TypeScript",
      "PostGIS",
      "MapLibre GL",
      "Valhalla",
      "Oracle Cloud",
      "Docker",
      "Nginx",
      "Dart",
      "Provider",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "SQLite",
      "Firebase",
      "Socket.IO",
      "Cloudflare R2",
    ],
    metrics: [
      { label: "Role", value: "Solo developer" },
      { label: "Languages", value: "Arabic & English" },
      { label: "Venue ranking", value: "PostGIS" },
      { label: "Offline catalog", value: "SQLite" },
    ],
    highlights: [
      "Deployed the backend in Docker on Oracle Cloud, configured Nginx for HTTPS and set up health checks and encrypted database backups.",
      "Built Smart Meetup for existing groups and one-off plans. It compares average distance, the longest trip and the spread between participants, with budget and rating preferences.",
      "Separated venue ranking from personal routing. Opening a result requests travel estimates for that viewer and marks the fastest available option.",
      "Designed a searchable SQLite place catalog with incremental updates and cached map regions for browsing offline.",
      "Connected invitations, venue voting, RSVPs, check-ins and outing chat. Queued messages can be sent after reconnecting.",
      "Redesigned sign-in and onboarding, added saved starting locations and built bilingual layouts with right-to-left navigation and light and dark themes.",
    ],
    architectureDetails: {
      frontend:
        "Flutter and Provider organize the app by feature. MapLibre renders venue markers and shared search areas.",
      backend:
        "Express and TypeScript serve the REST API. A private Valhalla service estimates travel on OpenStreetMap roads.",
      database:
        "Prisma manages the PostgreSQL schema. PostGIS narrows venue searches by geography, while SQLite stores the mobile catalog.",
      security:
        "Firebase Authentication identifies users. Group membership and location permissions govern access to planning data.",
      realtime:
        "Socket.IO updates chat and votes. Firebase Cloud Messaging delivers invitation and outing notifications.",
    },
    github: "https://github.com/MohamedMSalah/yalla5roga",
    live: null,
  },
];

const projectOrder = ["yalla-5roga", "cms", "alarmus", "manetho"];
projectsData.sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id));

const LAZY_PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const lazyImageObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            loadLazyPicture(entry.target);
            lazyImageObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "240px 0px", threshold: 0.01 },
      )
    : null;

function loadLazyPicture(img) {
  const src = img.dataset.src;
  if (!src || img.dataset.loaded === "true") return;
  img.dataset.loaded = "true";
  img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
  img.addEventListener("error", () => img.classList.add("is-loaded"), { once: true });
  img.src = src;
  if (img.complete && img.naturalWidth > 0) img.classList.add("is-loaded");
}

function observeLazyPictures(root) {
  root.querySelectorAll("img.project-cover[data-src]").forEach((img) => {
    if (!lazyImageObserver) {
      loadLazyPicture(img);
      return;
    }
    lazyImageObserver.observe(img);
  });
}

// Initialize Projects Rendering & Filtering
function initProjects() {
  const container = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!container) return;

  function renderProjects(filter = "all") {
    container.innerHTML = "";

    const filtered =
      filter === "all"
        ? projectsData
        : projectsData.filter(
            (p) =>
              p.category === filter ||
              (filter === "mobile" && (p.category === "mobile" || p.technologies.includes("Flutter"))),
          );

    filtered.forEach((project) => {
      const card = document.createElement("div");
      card.className = "project-card";

      const metricsHtml = project.metrics
        .map(
          (m) => `
        <div class="project-metric-item">
          <span class="project-metric-val">${m.value}</span>
          <span class="project-metric-lbl">${m.label}</span>
        </div>
      `,
        )
        .join("");

      const tagsHtml = project.technologies
        .slice(0, 5)
        .map(
          (t) => `
        <span class="tech-tag">${t}</span>
      `,
        )
        .join("");

      const coverHtml = project.image
        ? `<img class="project-cover" src="${LAZY_PLACEHOLDER}" data-src="${project.image}" alt="${project.imageAlt || project.title + " preview"}" width="1920" height="1080" decoding="async">`
        : `<div class="project-banner-decor"></div>`;

      card.innerHTML = `
        <div class="project-banner${project.demo ? " project-demo-banner" : ""}">
          ${coverHtml}
          ${
            project.demo
              ? `<button type="button" class="project-demo-trigger" data-id="${project.id}" aria-label="Watch ${project.title} demo, ${project.demo.duration}" aria-haspopup="dialog">
            <span><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1L14 8 3 15Z"/></svg>Watch demo <small>${project.demo.duration}</small></span>
          </button>`
              : ""
          }
        </div>
        <div class="project-body">
          <div class="project-header-meta">
            <div>
              <span class="badge badge-${project.badgeType}">${project.badge}</span>
              <h3 class="project-title">${project.title}</h3>
              <span class="project-company-badge">${project.company} • ${project.duration}</span>
            </div>
          </div>
          <p class="project-desc">${project.summary}</p>
          <div class="project-metrics-strip">
            ${metricsHtml}
          </div>
          ${project.id === "yalla-5roga" ? '<a class="read" href="#architecture">Explore system architecture</a>' : ""}
          <div class="project-tech-tags">
            ${tagsHtml}
            ${project.technologies.length > 5 ? `<span class="tech-tag">+${project.technologies.length - 5} more</span>` : ""}
          </div>
          <div class="project-footer">
            <button class="btn btn-outline btn-sm view-details-btn" data-id="${project.id}">
              <span>View details</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <div style="display: flex; gap: 0.5rem;">
              ${
                project.github
                  ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-icon btn-sm" title="View on GitHub" aria-label="View on GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>`
                  : "<span>Private source</span>"
              }
              ${
                project.live
                  ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-icon btn-sm" title="Watch demo video" aria-label="Watch demo video">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z"/></svg>
              </a>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;

      container.appendChild(card);
    });

    observeLazyPictures(container);

    // Reattach modal click handlers
    container.querySelectorAll(".view-details-btn, .project-demo-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        openProjectModal(id, btn);
      });
    });
  }

  // Filter clicks
  filterButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.setAttribute("aria-pressed", "true");
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderProjects(filter);
    });
  });

  // Initial render
  renderProjects("all");
}

// Modal open logic
let projectOpener;

function openProjectModal(projectId, opener) {
  const project = projectsData.find((p) => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalProjectBody");
  const modalTitle = document.getElementById("modalProjectTitle");

  if (!modalOverlay || !modalBody || !modalTitle) return;

  modalTitle.textContent = project.title;

  const highlightsList = project.highlights
    .map(
      (h) => `
    <li style="margin-bottom: 0.625rem; display: flex; align-items: flex-start; gap: 0.5rem;">
      <span style="color: var(--primary); font-weight: bold; line-height: 1;">✓</span>
      <span>${h}</span>
    </li>
  `,
    )
    .join("");

  const techPills = project.technologies
    .map(
      (t) => `
    <span class="tech-tag">${t}</span>
  `,
    )
    .join("");

  const portrait =
    project.demo && window.matchMedia("(max-width: 600px) and (orientation: portrait)").matches;
  const coverHtml = project.demo
    ? `<figure class="project-film">
        <video controls playsinline preload="none" class="${portrait ? "portrait-film" : ""}"
          aria-label="${project.title} animated demo" poster="${portrait ? project.demo.portraitPoster : project.image}"
          src="${portrait ? project.demo.vertical : project.demo.landscape}"></video>
        <figcaption>Animated demo with fictional data · ${project.demo.duration} · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a></figcaption>
      </figure>`
    : project.image
      ? `<img class="project-modal-cover" src="${project.image}" alt="${project.imageAlt || project.title + " preview"}" width="1920" height="1080" decoding="async">`
      : "";

  modalBody.innerHTML = `
    ${coverHtml}
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
      <span class="badge badge-${project.badgeType}">${project.badge}</span>
      <span style="font-family: var(--font-mono); font-size: 0.8125rem; color: var(--text-muted);">${project.company} | ${project.duration}</span>
    </div>

    <div>
      <h4 style="margin-bottom: 0.5rem; font-size: 1.0625rem;">Executive Overview</h4>
      <p style="color: var(--text-secondary); line-height: 1.7;">${project.overview || project.summary}</p>
    </div>

    <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
      <h4 style="margin-bottom: 0.75rem; font-size: 0.9375rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--primary);">Key Engineering Contributions</h4>
      <ul style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.6;">
        ${highlightsList}
      </ul>
    </div>

    <div class="project-architecture">
      <h4 style="margin-bottom: 0.75rem; font-size: 1.0625rem;">Architecture & Tech Stack</h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.75rem;">
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">Client / Mobile</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.frontend}</span>
        </div>
        ${
          project.architectureDetails.backend
            ? `
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">Backend & APIs</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.backend}</span>
        </div>`
            : ""
        }
        ${
          project.architectureDetails.database
            ? `
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">Database & Models</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.database}</span>
        </div>`
            : ""
        }
        ${
          project.architectureDetails.security
            ? `
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">Security & Auth</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.security}</span>
        </div>`
            : ""
        }
        ${
          project.architectureDetails.aiPipeline
            ? `
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">AI Models</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.aiPipeline}</span>
        </div>`
            : ""
        }
        ${
          project.architectureDetails.realtime
            ? `
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">Real-time & Maps</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.realtime}</span>
        </div>`
            : ""
        }
        ${
          project.architectureDetails.notifications
            ? `
        <div style="background: var(--bg-main); padding: 0.875rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <strong style="color: var(--text-primary); font-size: 0.8125rem; display: block; margin-bottom: 0.25rem;">Notifications</strong>
          <span style="font-size: 0.8125rem; color: var(--text-secondary);">${project.architectureDetails.notifications}</span>
        </div>`
            : ""
        }
      </div>
    </div>

    <div>
      <h4 style="margin-bottom: 0.5rem; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">Technologies Used</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${techPills}
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.75rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
      ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm"><span>Watch Demo</span></a>` : ""}
      ${
        project.github
          ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        <span>View Code</span>
      </a>`
          : "<span>Private source</span>"
      }
      <button class="btn btn-primary btn-sm modal-close-action">Close Details</button>
    </div>
  `;

  if (project.id === "yalla-5roga") {
    modalBody.querySelector(".project-architecture").replaceWith(document.getElementById("architecture"));
  }

  projectOpener = opener;
  modalOverlay.querySelector(".modal-card").scrollTop = 0;
  modalOverlay.classList.add("active");
  const video = modalBody.querySelector("video");
  (video || document.getElementById("modalCloseBtn")).focus({ preventScroll: true });
  if (video && opener?.classList.contains("project-demo-trigger")) {
    video.play().catch(() => {
      // Native controls remain available if the browser requires another tap.
    });
  }
  document.body.style.overflow = "hidden";

  modalOverlay.querySelector(".modal-close-action").addEventListener("click", closeProjectModal);
}

function closeProjectModal() {
  const modalOverlay = document.getElementById("projectModal");
  if (modalOverlay?.classList.contains("active")) {
    const video = modalOverlay.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    const study = modalOverlay.querySelector("#architecture");
    if (study) {
      document.getElementById("projectStudies").append(study);
      if (isStudyLink()) history.replaceState(null, "", "#projects");
    }
    modalOverlay.classList.remove("active");
    projectOpener?.focus({ preventScroll: true });
    projectOpener = null;
    document.body.style.overflow = "";
  }
}

// Global modal dismiss on ESC or overlay click
document.addEventListener("DOMContentLoaded", () => {
  const modalOverlay = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });

  initProjects();
  window.addEventListener("hashchange", followStudyLink);
  followStudyLink();
});

function isStudyLink() {
  return ["#architecture", "#meetup", "#decisions"].includes(location.hash);
}

function followStudyLink() {
  const dialog = document.getElementById("projectModal");
  if (!isStudyLink()) {
    if (dialog.querySelector("#architecture")) closeProjectModal();
    return;
  }
  if (!dialog.querySelector("#architecture")) {
    const opener = document.querySelector('.view-details-btn[data-id="yalla-5roga"]');
    document.getElementById("projects").scrollIntoView({ behavior: "instant" });
    openProjectModal("yalla-5roga", opener);
  }
  const target = document.querySelector(location.hash);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: "instant" });
}
