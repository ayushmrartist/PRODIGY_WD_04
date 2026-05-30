window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* CONTACT FORM DEMO */
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent successfully!");
  form.reset();
});

/* HERO BUTTON */
const hireBtn = document.querySelector(".hero-text button");

hireBtn.addEventListener("click", function () {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
  });
});

/* CARD ANIMATION ON LOAD */
const cards = document.querySelectorAll(".card");

window.addEventListener("load", () => {
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";

    setTimeout(() => {
      card.style.transition = "0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 150);
  });
});

/* TIMELINE ANIMATION */
const timelineItems = document.querySelectorAll(".timeline-item");

window.addEventListener("scroll", () => {
  timelineItems.forEach((item) => {
    const position = item.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
      item.style.transition = "0.6s ease";
    }
  });
});

/* INITIAL STATE */
timelineItems.forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(50px)";
});
