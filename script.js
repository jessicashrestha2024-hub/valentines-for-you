// Reason ❤️

const reasons = [
  "I love your smile.",
  "I love how you make me laugh.",
  "I love how comfortable I feel around you.",
  "I love your little habits.",
  "I love the way you care.",
  "I love your kindness.",
  "I love listening to your voice.",
  "I love how you make ordinary days special.",
  "I love your ambition and dreams.",
  "I love how you understand me.",
  "I love our silly moments.",
  "I love the memories we share.",
  "I love having you in my life.",
  "I love you simply because you're YOU. ❤️"
];

// SHOW THE TIME MESSAGE

function updateTimeMessage() {
  const hour = new Date().getHours();
  let message;

  if (hour < 12) {
    message = "Good morning, my love. I hope your day starts with a smile. ☀️";
  } else if (hour < 18) {
    message = "Good afternoon, handsome. Just a reminder that someone loves you. ❤️";
  } else {
    message = "Good evening, my favorite person. I hope you know how loved you are. 🌙";
  }

  document.getElementById("timeMessage").textContent = message;
}

updateTimeMessage();

// OPEN THE LOVE LETTER

function openLetter() {
  document.getElementById("loveContent").classList.remove("hidden");
  document.getElementById("envelope").textContent = "💌❤️";

  document.getElementById("loveContent").scrollIntoView({
    behavior: "smooth"
  });

  toggleMusic(true);
}

// DISPLAY THE 14 REASONS

const reasonsContainer = document.getElementById("reasons");

reasons.forEach((reason, index) => {
  const button = document.createElement("button");
  button.className = "reason-card";
  button.innerHTML = `<span>💗</span><small>Reason ${index + 1}</small>`;

  button.addEventListener("click", () => {
    button.innerHTML = `<span>❤️</span><p>${reason}</p>`;
  });

  reasonsContainer.appendChild(button);
});

// BACKGROUND MUSIC

const music = document.getElementById("backgroundMusic");

function toggleMusic(forcePlay = false) {
  const button = document.getElementById("musicButton");

  if (forcePlay || music.paused) {
    music.play()
      .then(() => {
        button.textContent = "♫ Pause our song";
      })
      .catch(() => {
        button.textContent = "♫ Click to play music";
      });
  } else {
    music.pause();
    button.textContent = "♫ Play our song";
  }
}

// FLOATING HEARTS

const heartContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["❤️", "💕", "💗", "💖"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 700);

// THE VALENTINE'S QUESTION

let noAttempts = 0;

function sayNo() {
  noAttempts++;

  const noButton = document.getElementById("noButton");
  const capybara = document.getElementById("capybara");
  const area = document.getElementById("buttonArea");

  if (noAttempts < 3) {
    const maxX = Math.max(0, area.clientWidth - noButton.offsetWidth);
    const maxY = 55;

    noButton.style.position = "absolute";
    noButton.style.left = Math.random() * maxX + "px";
    noButton.style.top = Math.random() * maxY + "px";

    if (noAttempts === 1) {
      noButton.textContent = "Are you sure? 🥺";
    } else {
      noButton.textContent = "Try again! 😭";
    }
  } else {
    noButton.classList.add("hidden");
    capybara.classList.remove("hidden");
  }
}

// WHEN HE FINALLY CLICKS YES

function sayYes() {
  document.getElementById("buttonArea").classList.add("hidden");
  document.getElementById("capybara").classList.add("hidden");
  document.getElementById("celebration").classList.remove("hidden");

  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 100);
  }

  document.getElementById("celebration").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}
