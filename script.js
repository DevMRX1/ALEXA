const cube = document.getElementById("cube");
const music = document.getElementById("music");

let isDragging = false;
let startX = 0, startY = 0;
let rotX = 0, rotY = 0;

/* ===== MÚSICA ===== */
function startMusic() {
  if (music.paused) {
    music.play().catch(err => console.log("Audio bloqueado:", err));
  }
}

// Intentar reproducir música al primer click o toque
document.body.addEventListener("click", startMusic, { once: true });
document.body.addEventListener("touchstart", startMusic, { once: true });

/* ===== ROTACIÓN TÁCTIL REAL ===== */
document.addEventListener("touchstart", e => {
  isDragging = true;
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
}, { passive: false });

document.addEventListener("touchmove", e => {
  if (!isDragging) return;
  e.preventDefault();

  const dx = e.touches[0].clientX - startX;
  const dy = e.touches[0].clientY - startY;

  rotY += dx * 0.25;
  rotX -= dy * 0.25;

  cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
}, { passive: false });

document.addEventListener("touchend", () => {
  isDragging = false;
});

/* ===== PARTÍCULAS ===== */
const particles = document.getElementById("particles");

function spawnParticle() {
  const p = document.createElement("div");
  p.classList.add("particle");

  if (Math.random() > 0.5) {
    p.classList.add("sparkle");
  } else {
    p.classList.add("heart");
    p.textContent = "💖";
  }

  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 6 + Math.random() * 4 + "s";

  particles.appendChild(p);

  setTimeout(() => p.remove(), 10000);
}

setInterval(spawnParticle, 300);