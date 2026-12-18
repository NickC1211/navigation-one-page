const menu = document.querySelector(".menu");
const burger = document.querySelector(".burger");
const links = Array.from(menu.querySelectorAll('a[href^="#section"]'));
const indicators = Array.from(document.querySelectorAll(".section-indicators a"));
const sections = Array.from(document.querySelectorAll("main section"));
const pill = menu.querySelector(".pill");

function isMobile() {
    return window.matchMedia("(max-width: 700px)").matches;
}

function movePill(link) {
    if (isMobile() && !menu.classList.contains("open")) return;

    const linkBox = link.getBoundingClientRect();
    const menuBox = menu.getBoundingClientRect();

    pill.style.left = `${linkBox.left - menuBox.left}px`;
    pill.style.top = `${linkBox.top - menuBox.top}px`;
    pill.style.width = `${linkBox.width}px`;
    pill.style.height = `${linkBox.height}px`;
}

function closeMobileMenu() {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
}

function goToSection(event) {
    event.preventDefault();
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    section.scrollIntoView({ behavior: "smooth" });
    closeMobileMenu();
}

function setActiveSection(section) {
    const sectionHash = `#${section.id}`;
    const activeLink = links.find(link => link.getAttribute("href") === sectionHash);

    links.forEach(link => {
        const isActive = link === activeLink;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    indicators.forEach(indicator => {
        const isActive = indicator.getAttribute("href") === sectionHash;
        indicator.classList.toggle("active", isActive);
        if (isActive) {
            indicator.setAttribute("aria-current", "location");
        } else {
            indicator.removeAttribute("aria-current");
        }
    });

    if (activeLink) movePill(activeLink);
}

links.forEach(link => {
    link.addEventListener("click", goToSection);
    link.addEventListener("mouseenter", () => movePill(link));
});

indicators.forEach(indicator => {
    indicator.addEventListener("click", goToSection);
});

menu.addEventListener("mouseleave", () => {
    const activeLink = menu.querySelector("a.active");
    if (activeLink) movePill(activeLink);
});

burger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        const activeLink = menu.querySelector("a.active");
        if (activeLink) movePill(activeLink);
    }
});

menu.addEventListener("keydown", event => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    const currentIndex = links.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (currentIndex + direction + links.length) % links.length;
    links[nextIndex].focus();
    links[nextIndex].click();
});

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target);
    });
}, { threshold: 0.6 });

sections.forEach(section => sectionObserver.observe(section));
