/**
 * Main Application Logic
 * Mohamed Mohamed Salah - Portfolio
 */

// Theme Management
function initTheme() {
  const themeToggleButtons = document.querySelectorAll(".theme-toggle-btn");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

  document.documentElement.setAttribute("data-theme", savedTheme);

  themeToggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  });
}

// Navigation & ScrollSpy
function initNavigation() {
  const header = document.querySelector(".site-header");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const navLinks = document.querySelectorAll(".nav-link");

  // Sticky header on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  });

  // Mobile menu open/close
  function openDrawer() {
    mobileDrawer.inert = false;
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    closeDrawerBtn.focus();
    mobileDrawer?.classList.add("open");
    drawerOverlay?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    mobileDrawer.inert = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.focus();
    mobileDrawer?.classList.remove("open");
    drawerOverlay?.classList.remove("open");
    document.body.style.overflow = "";
  }

  mobileMenuBtn?.addEventListener("click", openDrawer);
  closeDrawerBtn?.addEventListener("click", closeDrawer);
  drawerOverlay?.addEventListener("click", closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileDrawer.inert && !document.querySelector(".modal-overlay.active"))
      closeDrawer();
  });

  // ScrollSpy
  const sections = document.querySelectorAll("section[id]");

  function updateScrollSpy() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateScrollSpy);
  updateScrollSpy();
}

function initPortrait() {
  const modal = document.getElementById("portraitModal");
  const openButtons = document.querySelectorAll("#openPortraitBtn, #openPortraitBtnDrawer");
  const closeButton = document.getElementById("closePortraitBtn");
  if (!modal) return;

  let opener;
  function openPortrait(event) {
    opener = event.currentTarget;
    modal.classList.add("active");
    closeButton.focus();
    document.body.style.overflow = "hidden";
  }

  function closePortrait() {
    modal.classList.remove("active");
    opener?.focus();
    document.body.style.overflow = document.querySelector(".mobile-drawer.open") ? "hidden" : "";
  }

  openButtons.forEach((button) => button.addEventListener("click", openPortrait));
  closeButton?.addEventListener("click", closePortrait);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closePortrait();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) closePortrait();
  });
}

function initMeetupExample() {
  const buttons = document.querySelectorAll(".choices button");
  const rows = document.querySelectorAll(".distances div");
  const summary = document.querySelector(".distances p");
  const examples = [
    { km: [1, 2, 8], note: summary.textContent },
    { km: [4, 4, 5], note: "13 km in total. Two extra kilometres for the group cut Nour’s trip by three." },
  ];
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      const { km, note } = examples[index];
      rows.forEach((row, i) => {
        row.querySelector("i").style.setProperty("--length", (km[i] / 8) * 100 + "%");
        row.querySelector("b").textContent = km[i] + " km";
      });
      summary.textContent = note;
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initPortrait();
  initMeetupExample();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const panel =
    document.querySelector(".modal-overlay.active") || document.querySelector(".mobile-drawer.open");
  if (!panel) return;
  const items = panel.querySelectorAll("button, a[href], video[controls], summary");
  const first = items[0];
  const last = items[items.length - 1];
  if (document.activeElement === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});
