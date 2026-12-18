if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(".card, .content h2")
    .forEach((el) => observer.observe(el));
}

const rail = document.querySelector(".rail");
const [previous, next] = document.querySelectorAll(".controls button");

function updateControls() {
  previous.disabled = rail.scrollLeft < 2;
  next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
}

function moveArticle(direction) {
  const step =
    rail.firstElementChild.offsetWidth +
    parseFloat(getComputedStyle(rail).columnGap);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollBy({
    left: direction * step,
    behavior: reducedMotion ? "instant" : "smooth",
  });
}

previous.addEventListener("click", () => moveArticle(-1));
next.addEventListener("click", () => moveArticle(1));
rail.addEventListener("scroll", updateControls, { passive: true });
window.addEventListener("resize", updateControls);
updateControls();

const siteMenu = document.querySelector(".site-menu");
if (siteMenu) {
  document.addEventListener("click", (event) => {
    if (!siteMenu.contains(event.target) || event.target.closest("a"))
      siteMenu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteMenu.open) {
      siteMenu.open = false;
      siteMenu.querySelector("summary").focus();
    }
  });
}
