// WELCOME MESSAGE
window.onload = function() {
  console.log("Welcome to JaceShots website!");
  handleFadeIn(); // initial check
};

// BOOK NOW BUTTON
const bookBtn = document.getElementById("bookBtn");
bookBtn.addEventListener("click", () => {
  window.location.href = "tel:+639171234567";
});

// DARK/LIGHT TOGGLE
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});

// HEADER LETTER DROP ANIMATION
const title = document.getElementById("siteTitle");
const text = title.textContent;
title.textContent = "";
text.split("").forEach((char, i) => {
  const span = document.createElement("span");
  span.innerHTML = char === " " ? "&nbsp;" : char; // preserve spaces
  span.style.display = "inline-block";
  span.style.animation = `drop 0.5s forwards`;
  span.style.animationDelay = `${i * 0.05}s`;
  title.appendChild(span);
});

// SUBTITLE CASCADING FADE-IN
const subtitle = document.getElementById("subtitle");
subtitle.style.opacity = 0;
subtitle.style.transform = "translateY(20px)";
subtitle.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
setTimeout(() => {
  subtitle.style.opacity = 1;
  subtitle.style.transform = "translateY(0)";
}, text.length * 50 + 200); // starts after title animation ends

// FADE-IN ON SCROLL
const faders = document.querySelectorAll('.fade-in');
function handleFadeIn() {
  const triggerBottom = window.innerHeight * 0.85;
  faders.forEach(fader => {
    const top = fader.getBoundingClientRect().top;
    if (top < triggerBottom) {
      fader.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', handleFadeIn);

