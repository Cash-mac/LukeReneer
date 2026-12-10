"use strict";

document.documentElement.classList.add("js");

const navToggle = document.querySelector(".mobile-toggle");
const navigation = document.querySelector(".main-nav");
const projectsMenu = document.querySelector(".projects-menu");
const summary = projectsMenu?.querySelector("summary");
const desktopPointer = window.matchMedia("(hover: hover) and (min-width: 601px)");
let openedByHover = false;

function closeProjects() {
  if (!projectsMenu) return;
  projectsMenu.open = false;
  openedByHover = false;
}

function closeNavigation() {
  if (!navToggle || !navigation) return;
  navigation.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
  closeProjects();
}

navToggle?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  if (!isOpen) closeProjects();
});

projectsMenu?.addEventListener("pointerenter", () => {
  if (desktopPointer.matches && !projectsMenu.open) {
    projectsMenu.open = true;
    openedByHover = true;
  }
});

projectsMenu?.addEventListener("pointerleave", () => {
  if (openedByHover && !projectsMenu.contains(document.activeElement)) closeProjects();
});

summary?.addEventListener("click", (event) => {
  // A click after hover pins the already-open menu until another click or Escape.
  if (openedByHover) {
    event.preventDefault();
    openedByHover = false;
  }
});

summary?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  openedByHover = false;
  projectsMenu.open = !projectsMenu.open;
});

document.addEventListener("click", (event) => {
  if (!projectsMenu?.contains(event.target)) closeProjects();
  if (!event.target.closest(".header-inner")) closeNavigation();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (projectsMenu?.open) {
    closeProjects();
    summary.focus();
  } else if (navigation?.classList.contains("is-open")) {
    closeNavigation();
    navToggle.focus();
  }
});

projectsMenu?.addEventListener("focusout", (event) => {
  if (!projectsMenu.contains(event.relatedTarget)) closeProjects();
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

window.matchMedia("(min-width: 601px)").addEventListener("change", closeNavigation);

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
