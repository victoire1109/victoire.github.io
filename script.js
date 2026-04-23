let current = 1;
let i = 0;
let animating = false;
let startTime = null;

// =========================
// NAVIGATION
// =========================
function nextPage() {
  const currentPage = document.getElementById("page" + current);
  if (currentPage) currentPage.classList.remove("active");

  current++;

  const nextPage = document.getElementById("page" + current);
  if (nextPage) nextPage.classList.add("active");

  if (current === 4) typeWriter();

  if (current === 5) {
    resizeCanvas();
    startHeartAnimation();
  }
}

// =========================
// BOUTON NON QUI FUIT
// =========================
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.style.transition = "0.2s ease";

  const texts = ["Non 😅", "T'es sûre ? 😏", "Réfléchis bien 😌", "Impossible 😂"];

  function moveBtn() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noBtn.innerText = texts[Math.floor(Math.random() * texts.length)];
  }

  noBtn.addEventListener("mouseenter", moveBtn);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveBtn();
  });
}

// =========================
// TYPEWRITER
// =========================
const message = `Depuis que tu es entrée dans ma vie… 💫
quelque chose en moi a changé.
Comme si mon cœur avait appris une nouvelle façon de battre. ❤️

Au début c'était doux…
Puis tu es devenue une évidence. ✨

Avec toi, tout devient différent.
Plus vivant. Plus vrai. ❤️`;

function typeWriter() {
  const el = document.getElementById("text");
  if (!el) return;

  if (i === 0) el.innerHTML = "";

  if (i < message.length) {
    el.innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 35);
  }
}

// =========================
// CANVAS SETUP
// =========================
const canvas = document.getElementById("canvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];
let heartPoints = [];

// resize canvas
function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  buildHeart();
}

window.addEventListener("resize", () => {
  if (current === 5) resizeCanvas();
});

// =========================
// CŒUR MATHÉMATIQUE
// =========================
function heart(t) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y:
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
  };
}

function getScale() {
  return Math.min(window.innerWidth, window.innerHeight) / 80;
}

// créer cœur
function buildHeart() {
  heartPoints = [];
  particles = [];

  const scale = getScale();

  for (let j = 0; j < 300; j++) {
    const t = Math.random() * Math.PI * 2;
    const p = heart(t);

    heartPoints.push({
      x: canvas.width / 2 + p.x * scale,
      y: canvas.height / 2 - p.y * scale
    });
  }

  for (let j = 0; j < 300; j++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      targetX: heartPoints[j].x,
      targetY: heartPoints[j].y
    });
  }
}

// =========================
// START ANIMATION
// =========================
function startHeartAnimation() {
  if (!ctx) return;

  animating = true;
  startTime = null;
  animateHeart();
}

// =========================
// ANIMATION
// =========================
function animateHeart() {
  if (!animating || !ctx) return;

  if (!startTime) startTime = Date.now();

  // fond noir
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // particules cœur
  particles.forEach(p => {
    p.x += (p.targetX - p.x) * 0.05;
    p.y += (p.targetY - p.y) * 0.05;

    ctx.shadowBlur = 15;
    ctx.shadowColor = "#FFD86B";

    ctx.fillStyle = "#FFD86B";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  // =========================
  // TEXTE FINAL PROPRE (FIXÉ)
  // =========================
  if (Date.now() - startTime > 5000) {
    const fontSize = Math.max(14, Math.min(26, window.innerWidth / 28));
    const cx = canvas.width / 2;

    // 👇 bien en dessous du cœur
    const cy = canvas.height / 2 + 240;

    const text =
      "🕊️💫🎂🎉 Joyeux anniverssaire Coco 🎉🎂💫🕊️";

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFD86B";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#FFD86B";
    ctx.font = `bold ${fontSize}px Arial`;

    const maxWidth = canvas.width * 0.9;
    const words = text.split(" ");
    let line = "";
    let lineY = cy;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";

      if (ctx.measureText(testLine).width > maxWidth) {
        ctx.fillText(line, cx, lineY);
        line = words[n] + " ";
        lineY += fontSize + 8;
      } else {
        line = testLine;
      }
    }

    ctx.fillText(line, cx, lineY);
  }

  requestAnimationFrame(animateHeart);
}