const header = document.querySelector("#site-header");
const menuButton = document.querySelector("#header-hamburger");
const nav = document.querySelector("#header-nav");
const dropdown = document.querySelector("#products-dropdown");
const productsButton = document.querySelector("#products-toggle");
const hoverDropdown = window.matchMedia("(hover: hover) and (min-width: 769px)");

function setProducts(open) {
    dropdown.classList.toggle("open", open);
    productsButton.setAttribute("aria-expanded", String(open));
}

function setMenu(open) {
    menuButton.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("nav--open", open);

    if (!open) setProducts(false);
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("nav--open")));
productsButton.addEventListener("click", () => {
    setProducts(hoverDropdown.matches || !dropdown.classList.contains("open"));
});
dropdown.addEventListener("mouseenter", () => {
    if (hoverDropdown.matches) setProducts(true);
});
dropdown.addEventListener("mouseleave", () => {
    if (hoverDropdown.matches && !dropdown.contains(document.activeElement)) setProducts(false);
});
nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("click", event => {
    if (!header.contains(event.target)) setMenu(false);
    else if (!dropdown.contains(event.target)) setProducts(false);
});
document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    if (dropdown.classList.contains("open")) {
        setProducts(false);
        productsButton.focus();
    } else if (nav.classList.contains("nav--open")) {
        setMenu(false);
        menuButton.focus();
    }
});

const projectsLink = nav.querySelector('[href="#portfolio"]');
const demosLink = nav.querySelector('[href="#demos"]');
const demos = document.getElementById("demos");

function updateHeader() {
    header.classList.toggle("header--scrolled", window.scrollY > 60);

    const pageHeight = document.documentElement.scrollHeight;
    const fitsInViewport = pageHeight <= window.innerHeight;
    const atBottom = !fitsInViewport && window.scrollY + window.innerHeight >= pageHeight - 1;
    const showingDemos = atBottom
        || demos.getBoundingClientRect().top <= window.innerHeight * 0.4
        || (fitsInViewport && window.location.hash === "#demos");
    projectsLink.classList.toggle("active", !showingDemos);
    demosLink.classList.toggle("active", showingDemos);
}

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("hashchange", updateHeader);
updateHeader();

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!motionPreference.matches) {
    const canvas = document.querySelector("#particles-canvas");

    try {
        const { ParticleSystem } = await import("./particles.js");
        if (!motionPreference.matches) {
            const particles = new ParticleSystem(canvas);
            motionPreference.addEventListener("change", () => particles.destroy(), { once: true });
        }
    } catch (error) {
        // The gallery remains available in browsers without WebGL.
        canvas.hidden = true;
    }
}
