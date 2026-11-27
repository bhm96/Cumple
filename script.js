const openingScreen = document.querySelector("#opening-screen");
const openLetterButton = document.querySelector("#open-letter");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#opening-password");
const forgotPasswordButton = document.querySelector("#forgot-password");
const passwordHint = document.querySelector("#password-hint");
const passwordFeedback = document.querySelector("#password-feedback");
const siteShell = document.querySelector("#site-shell");
const homeLink = document.querySelector(".wordmark");
const musicButton = document.querySelector("#music-button");
const birthdaySong = document.querySelector("#birthday-song");
const giftSong = document.querySelector("#gift-song");
const letterCopy = document.querySelector("#letter-copy");
const giftButton = document.querySelector("#gift-button");
const giftReveal = document.querySelector("#gift-reveal");
const musicTracks = [
  "audio/Ed Sheeran - photograph sub español.mp3",
  "audio/Ed Sheeran - Perfect (Lyrics).mp3",
  "audio/Ed Sheeran - Thinking Out Loud (Traducida al español).mp3"
];

const birthdayMessage = `¡Feliz cumpleaños, mi princesita hermosa! 💖🎂

Hoy es un día muy especial porque celebramos la vida de una persona maravillosa: tú. Quiero que sepas cuánto te amo y lo feliz que me hace tenerte a mi lado. Después de estos ocho años juntos, miro todo lo que hemos vivido y siento una enorme gratitud por cada momento que hemos compartido.

Hemos viajado, conocido lugares y creado recuerdos que siempre llevaré en el corazón. También hemos pasado por días difíciles, desacuerdos y peleas, pero incluso en esos momentos hemos aprendido, crecido y encontrado la manera de seguir adelante. Y, por supuesto, hemos tenido muchísimos momentos felices, llenos de risas, cariño y complicidad. Cada etapa de nuestra historia es parte de lo que somos, y no cambiaría por nada todo lo que hemos vivido juntos.

Gracias por ser mi compañera, por tu cariño, por tu paciencia y por todas las formas en que haces que mi vida sea más bonita. Me encanta compartir mis días contigo, apoyarte, reírnos juntos y soñar con todas las aventuras que todavía nos esperan. Ojalá la vida nos regale muchos más viajes, abrazos, celebraciones y recuerdos para guardar.

En tu cumpleaños deseo que recibas todo el amor y la felicidad que mereces. Que este nuevo año de vida venga lleno de sueños cumplidos, sonrisas, salud y momentos hermosos. Yo quiero seguir estando a tu lado, acompañándote y celebrando cada paso que des.

Te amo muchísimo, mi princesita. Gracias por estos ocho años tan especiales y por ser tú. ¡Feliz cumpleaños, mi amor! 💕🎉`;

const relationshipStart = new Date(2018, 8, 25);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let typingStarted = false;
let heartTimer;
let currentTrackIndex = 0;
let activeAudio = birthdaySong;
let passwordUnlocked = false;

birthdaySong.src = musicTracks[currentTrackIndex];

homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  if (heartTimer) {
    window.clearInterval(heartTimer);
    heartTimer = undefined;
  }
  document.querySelectorAll(".heart-particle").forEach((heart) => heart.remove());
  document.querySelectorAll(".celebration-particle").forEach((particle) => particle.remove());
  birthdaySong.pause();
  giftSong.pause();
  currentTrackIndex = 0;
  birthdaySong.src = musicTracks[currentTrackIndex];
  giftSong.currentTime = 0;
  activeAudio = birthdaySong;
  musicButton.classList.remove("is-playing");
  musicButton.setAttribute("aria-pressed", "false");
  musicButton.setAttribute("aria-label", "Reproducir música");
  musicButton.title = "Reproducir música";
  passwordUnlocked = false;
  openLetterButton.disabled = true;
  passwordForm.hidden = false;
  passwordInput.value = "";
  passwordHint.hidden = true;
  passwordFeedback.textContent = "";
  siteShell.classList.remove("is-visible");
  siteShell.inert = true;
  openingScreen.classList.remove("is-hidden", "is-opening");
});

function addMonthsClamped(date, months) {
  const result = new Date(date);
  const day = result.getDate();
  result.setDate(1);
  result.setMonth(result.getMonth() + months);
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
  result.setDate(Math.min(day, lastDay));
  return result;
}

function updateRelationshipCounter() {
  const now = new Date();
  let cursor = new Date(relationshipStart);
  let years = 0;
  let months = 0;
  while (addMonthsClamped(cursor, 12) <= now) {
    cursor = addMonthsClamped(cursor, 12);
    years += 1;
  }
  while (addMonthsClamped(cursor, 1) <= now) {
    cursor = addMonthsClamped(cursor, 1);
    months += 1;
  }

  const dayCursor = new Date(cursor);
  dayCursor.setHours(0, 0, 0, 0);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const days = Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
    Date.UTC(dayCursor.getFullYear(), dayCursor.getMonth(), dayCursor.getDate())) / 86400000);
  dayCursor.setDate(dayCursor.getDate() + days);
  const hours = Math.floor((now - dayCursor) / 3600000);

  document.querySelector('[data-counter="years"]').textContent = years;
  document.querySelector('[data-counter="months"]').textContent = months;
  document.querySelector('[data-counter="days"]').textContent = days;
  document.querySelector('[data-counter="hours"]').textContent = hours;
}

function createHeart() {
  if (document.hidden || !siteShell.classList.contains("is-visible")) return;
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = Math.random() > 0.45 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.setProperty("--drift", `${Math.round(Math.random() * 120 - 60)}px`);
  heart.style.fontSize = `${12 + Math.random() * 15}px`;
  heart.style.opacity = `${0.35 + Math.random() * 0.45}`;
  heart.style.animationDuration = `${6 + Math.random() * 5}s`;
  document.body.append(heart);
  window.setTimeout(() => heart.remove(), 11500);
}

async function startMusic() {
  const audio = activeAudio;
  try {
    await audio.play();
    musicButton.classList.add("is-playing");
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pausar música");
    musicButton.title = "Pausar música";
  } catch (error) {
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "No se pudo reproducir la música. Comprueba los archivos en audio");
    musicButton.title = "Comprueba los archivos de música en audio";
    console.warn(`No se pudo reproducir ${audio.currentSrc || audio.src}. Comprueba que el archivo exista y sea válido.`, error);
  }
}

function startCelebration() {
  if (reduceMotion) return;
  document.querySelectorAll(".celebration-particle").forEach((particle) => particle.remove());

  const colors = ["#d7788f", "#c9bddc", "#e7b66f", "#f0a3b5", "#a991c5"];
  const addParticle = (className, text, duration, delay) => {
    const particle = document.createElement("span");
    particle.className = `celebration-particle ${className}`;
    particle.setAttribute("aria-hidden", "true");
    particle.textContent = text;
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.setProperty("--fall-duration", `${duration}ms`);
    particle.style.setProperty("--fall-delay", `${delay}ms`);
    particle.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    document.body.append(particle);
    window.setTimeout(() => particle.remove(), duration + delay + 250);
    return particle;
  };

  for (let index = 0; index < 65; index += 1) {
    const duration = 4500 + Math.random() * 3500;
    const delay = Math.random() * 1500;
    const particle = addParticle("confetti-particle", "", duration, delay);
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.width = `${6 + Math.random() * 6}px`;
    particle.style.height = `${10 + Math.random() * 9}px`;
  }

  for (let index = 0; index < 12; index += 1) {
    const duration = 6500 + Math.random() * 3000;
    const delay = Math.random() * 1800;
    const particle = addParticle("balloon-particle", "🎈", duration, delay);
    particle.style.fontSize = `${28 + Math.random() * 20}px`;
  }
}

function startLetterTyping() {
  if (typingStarted) return;
  typingStarted = true;
  if (reduceMotion) {
    letterCopy.textContent = birthdayMessage;
    letterCopy.classList.add("is-complete");
    return;
  }
  let position = 0;
  const typeNext = () => {
    letterCopy.textContent = birthdayMessage.slice(0, position);
    position += 2;
    if (position <= birthdayMessage.length) {
      window.setTimeout(typeNext, 24);
    } else {
      letterCopy.textContent = birthdayMessage;
      letterCopy.classList.add("is-complete");
    }
  };
  typeNext();
}

function openBirthdayPage() {
  if (openingScreen.classList.contains("is-opening")) return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  activeAudio = birthdaySong;
  startMusic();
  openingScreen.classList.add("is-opening");
  window.setTimeout(() => {
    openingScreen.classList.add("is-hidden");
    siteShell.inert = false;
    siteShell.classList.add("is-visible");
    heartTimer = window.setInterval(createHeart, 850);
  }, 720);
}

openLetterButton.addEventListener("click", () => {
  if (passwordUnlocked) openBirthdayPage();
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredPassword = passwordInput.value.trim();
  if (!enteredPassword || enteredPassword.toLowerCase() !== "gatito") {
    passwordFeedback.textContent = enteredPassword
      ? "Esa no es la palabra. Inténtalo otra vez o pide una pista."
      : "ESO NO ESTA BIEN MI AMOR";
    if (enteredPassword) passwordInput.select();
    openLetterButton.classList.remove("is-rejected");
    void openLetterButton.offsetWidth;
    openLetterButton.classList.add("is-rejected");
    window.setTimeout(() => openLetterButton.classList.remove("is-rejected"), 600);
    return;
  }
  passwordUnlocked = true;
  passwordFeedback.textContent = "";
  passwordForm.hidden = true;
  openLetterButton.disabled = false;
  openLetterButton.click();
});

forgotPasswordButton.addEventListener("click", () => {
  passwordHint.hidden = false;
  passwordFeedback.textContent = "";
});

document.querySelectorAll(".photo-frame img").forEach((image) => {
  const placeholder = image.nextElementSibling;
  const showImage = () => {
    image.classList.add("is-loaded");
    placeholder.hidden = true;
  };
  image.addEventListener("load", showImage);
  image.addEventListener("error", () => {
    image.classList.remove("is-loaded");
    placeholder.hidden = false;
  });
  if (image.complete && image.naturalWidth > 0) showImage();
});

document.querySelectorAll(".reason-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".reason-card.is-flipped").forEach((openCard) => {
      if (openCard === card) return;
      openCard.classList.remove("is-flipped");
      openCard.setAttribute("aria-pressed", "false");
      const number = openCard.querySelector(".reason-number").textContent;
      openCard.setAttribute("aria-label", `Descubrir razón número ${number}`);
    });
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
    const number = card.querySelector(".reason-number").textContent;
    card.setAttribute("aria-label", flipped ? `Ocultar razón número ${number}` : `Descubrir razón número ${number}`);
  });
});

giftButton.addEventListener("click", () => {
  const isExpanded = giftButton.getAttribute("aria-expanded") === "true";
  giftButton.setAttribute("aria-expanded", String(!isExpanded));
  giftReveal.hidden = isExpanded;
  giftButton.innerHTML = isExpanded
    ? '¿Quieres tu regalo? <span aria-hidden="true">♡</span>'
    : '¡Aquí va tu sorpresa! <span aria-hidden="true">♡</span>';

  if (!isExpanded) {
    birthdaySong.pause();
    activeAudio = giftSong;
    giftSong.currentTime = 0;
    startMusic();
    startCelebration();
  }
});

musicButton.addEventListener("click", async () => {
  if (activeAudio.paused) {
    await startMusic();
  } else {
    activeAudio.pause();
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Reproducir música");
    musicButton.title = "Reproducir música";
  }
});

birthdaySong.addEventListener("ended", async () => {
  if (activeAudio !== birthdaySong) return;
  currentTrackIndex = (currentTrackIndex + 1) % musicTracks.length;
  birthdaySong.src = musicTracks[currentTrackIndex];
  await startMusic();
});

giftSong.addEventListener("ended", () => {
  musicButton.classList.remove("is-playing");
  musicButton.setAttribute("aria-pressed", "false");
  musicButton.setAttribute("aria-label", "Reproducir música");
  musicButton.title = "Reproducir música";
});

updateRelationshipCounter();
window.setInterval(updateRelationshipCounter, 60000);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const letterObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      startLetterTyping();
      observer.disconnect();
    }
  }, { threshold: 0.2 });
  letterObserver.observe(letterCopy);
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  startLetterTyping();
}

window.addEventListener("pagehide", () => {
  if (heartTimer) window.clearInterval(heartTimer);
});
