const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".bandeau nav a");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navigationLinks.forEach((link) => {
      link.classList.toggle("actif", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25, 0.5] });

  sections.forEach((section) => observer.observe(section));
}

const accueilLink = document.querySelector('.bandeau nav a[href="#accueil"]');
const accueil = document.querySelector("#accueil");
if (accueilLink && "IntersectionObserver" in window) {
  const accueilObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      navigationLinks.forEach((link) => link.classList.remove("actif"));
      accueilLink.classList.add("actif");
    }
  }, { threshold: 0.6 });
  accueilObserver.observe(accueil);
}

const annee = document.querySelector("#annee");
if (annee) annee.textContent = new Date().getFullYear();