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
