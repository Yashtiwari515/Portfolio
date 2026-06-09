const cur = document.getElementById("cur"),
  ring = document.getElementById("ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + "px";
  cur.style.top = my + "px";
});
(function loop() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(loop);
})();
document.querySelectorAll("a,.tag,button").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    ring.style.width = "48px";
    ring.style.height = "48px";
  });
  el.addEventListener("mouseleave", () => {
    ring.style.width = "32px";
    ring.style.height = "32px";
  });
});

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  },
  { threshold: 0.06 },
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
setTimeout(() => {
  document.querySelectorAll("#about .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("show"), i * 120);
  });
}, 60);
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".topbar-nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
