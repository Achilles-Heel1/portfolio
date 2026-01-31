// Animation des projets quand ils entrent dans l'écran
const projets = document.querySelectorAll(".projet");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2
  }
);

projets.forEach(projet => observer.observe(projet));


// Effet clic sur projet (placeholder pro)
projets.forEach(projet => {
  projet.addEventListener("click", () => {
    const titre = projet.querySelector("h3").textContent;
    alert(`Projet sélectionné : ${titre}`);
  });
});


// Animation du header au scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
  } else {
    header.style.backgroundColor = "transparent";
  }
});