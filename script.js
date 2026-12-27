// script.js - makes the website interactive

// 1. MOBILE MENU: open or close when the button is pressed
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#nav");

function closeMenu() {
  menu.classList.remove("open");
  menuButton.textContent = "☰";
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", function () {
  if (menu.classList.contains("open")) {
    closeMenu();
  } else {
    menu.classList.add("open");
    menuButton.textContent = "✕";
    menuButton.setAttribute("aria-expanded", "true");
  }
});

menu.addEventListener("click", closeMenu);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeMenu();
});

// 2. SCROLLING: highlight the current section and show the back-to-top button
const menuLinks = document.querySelectorAll('#nav a[href^="#"]');
const topButton = document.querySelector("#backToTop");

function onScroll() {
  topButton.hidden = window.scrollY < 450;

  let current = null;
  for (const link of menuLinks) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top < 200) current = link;
  }
  for (const link of menuLinks) {
    link.classList.toggle("active-section", link === current);
    if (link === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", onScroll);
onScroll();

// 3. PROJECT FILTER: show only the cards with the chosen tag
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;
    let count = 0;

    for (const card of cards) {
      const tags = card.dataset.category.split(" ");   // for example: "cpp js"
      const show = chosen === "all" || tags.includes(chosen);
      card.hidden = !show;
      if (show) count++;
    }

    for (const other of filterButtons) {
      other.classList.toggle("active", other === button);
      other.setAttribute("aria-pressed", other === button);
    }
    document.querySelector("#projectEmpty").hidden = count > 0;
  });
}

// 4. CONTACT FORM: check every field, then prepare an email
const form = document.querySelector("#contactForm");

function checkField(id, message, isCorrect) {
  const error = document.querySelector("#" + id + "Error");
  error.textContent = message;
  error.hidden = isCorrect;
  document.querySelector("#" + id).setAttribute("aria-invalid", !isCorrect);
  return isCorrect;
}

if (form) {
  const readyBox = document.querySelector("#ready");

  form.addEventListener("input", function () {
    readyBox.hidden = true;        // the text changed, so check it again
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();        // stay on the page and keep the typed text

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // text @ text . text

    const nameOk = checkField("name", "Please enter your name.", name !== "");
    const emailOk = checkField("email", "Please enter a correct email, like name@example.com.", emailPattern.test(email));
    const subjectOk = checkField("subject", "Please enter a subject.", subject !== "");
    const messageOk = checkField("message", "Please write a message.", message !== "");

    if (nameOk && emailOk && subjectOk && messageOk) {
      const body = message + "\n\nFrom: " + name + " (" + email + ")";
      document.querySelector("#openEmail").href =
        "mailto:mariamamin529@gmail.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      readyBox.hidden = false;
      readyBox.focus();
    } else {
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });
}

// 5. MISSING IMAGES: show the description if a picture cannot load
for (const image of document.querySelectorAll("img")) {
  image.addEventListener("error", function () {
    const text = document.createElement("p");
    text.textContent = "Image unavailable: " + image.alt;
    image.replaceWith(text);
  });
}
