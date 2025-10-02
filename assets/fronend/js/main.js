const toggleButton = document.querySelector(".navigation-toggle");
const sidebarOverlay = document.querySelector(".sidebar-overlay");
const listItems = document.querySelectorAll(".primary-navigation li");

toggleButton.addEventListener("click", () => {
  const isPressed = toggleButton.getAttribute("aria-pressed") === "true";
  toggleButton.setAttribute("aria-pressed", !isPressed);

  sidebarOverlay.classList.toggle("active", !isPressed);
  sidebarOverlay.setAttribute("aria-hidden", isPressed);

  listItems.forEach((item) => item.classList.toggle("active", !isPressed));
});

const Close_Side = document.querySelector(".Close_Side");

Close_Side.addEventListener("click", () => {
  // زرار الإغلاق دايمًا يقفل
  toggleButton.setAttribute("aria-pressed", false);
  sidebarOverlay.classList.remove("active");
  sidebarOverlay.setAttribute("aria-hidden", true);

  listItems.forEach((item) => item.classList.remove("active"));
});
