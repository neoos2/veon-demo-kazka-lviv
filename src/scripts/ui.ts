// Small UI behaviours; the page works without them (content, anchors, <details> menu and terms are native).
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");
const dock = document.querySelector<HTMLElement>("[data-dock]");

// Header line once the page scrolls.
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile channel dock appears after the first screen.
if (dock && hero && "IntersectionObserver" in window) {
  dock.classList.add("is-managed");
  const io = new IntersectionObserver(([entry]) => {
    dock.classList.toggle("is-shown", !entry.isIntersecting);
  }, { threshold: 0, rootMargin: "-40% 0px 0px 0px" });
  io.observe(hero);
}

// Close the mobile menu after choosing an anchor or pressing Escape.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}
