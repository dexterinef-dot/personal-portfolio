const mobileMenu = document.querySelector("#mobile-menu");
const mobileMenuDropdown = document.querySelector("#mobile-menu-dropdown");
const mobileMenuClose = document.querySelector("#mobile-menu-close");
const projectItems = document.querySelectorAll("#project-items");

mobileMenu.addEventListener("click", () => {
  mobileMenuDropdown.classList.remove("hidden");
  mobileMenuDropdown.classList.add("flex");
  mobileMenuClose.classList.remove("hidden");
});

mobileMenuClose.addEventListener("click", () => {
  mobileMenuDropdown.classList.remove("flex");
  mobileMenuDropdown.classList.add("hidden");
  mobileMenuClose.classList.add("hidden");
});

function isVisible(el) {
  const rect = el.getBoundingClientRect();
  const viewHeight =
    window.innerHeight || document.documentElement.clientHeight;

  return (
    rect.top < viewHeight * 0.8 && // top enters 80% of viewport height
    rect.bottom > 0 // not scrolled past
  );
}

function handleScroll() {
  projectItems.forEach((item) => {
    if (isVisible(item)) {
      item.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll(); // run once on load in case items are already visible
