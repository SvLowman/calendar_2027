document.addEventListener("click", (event) => {
  const button = event.target.closest(".accordion-button[aria-controls]");
  if (!button) return;

  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel?.classList.contains("accordion-panel")) return;

  const open = panel.classList.toggle("open");
  panel.inert = !open;
  button.setAttribute("aria-expanded", String(open));
});
