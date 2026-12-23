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

const sectionLinks = [...document.querySelectorAll('.nav-neural__node[href^="#"]')].map(link => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
}));
const headerLinks = nav.querySelectorAll('.site-header__link[href^="#"]');
const sectionConnections = document.querySelectorAll(".nav-neural__svg > path");
let currentSection;

function updateHeader() {
    header.classList.toggle("header--scrolled", window.scrollY > 60);

    const active = sectionLinks.findLast(({ section }) => section.getBoundingClientRect().top <= window.innerHeight * 0.4);
    if (!active || active === currentSection) return;

    currentSection = active;
    for (const item of sectionLinks) {
        const selected = item === active;
        item.link.classList.toggle("active", selected);
        item.link.parentElement.classList.toggle("active-group", selected);
        if (selected) item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
    }
    for (const link of headerLinks) {
        link.classList.toggle("active", link.hash === "#" + active.section.id);
    }
    sectionConnections.forEach((connection, index) => {
        connection.classList.toggle("active", sectionLinks[index] === active);
    });
}

window.addEventListener("scroll", updateHeader, { passive: true });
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
