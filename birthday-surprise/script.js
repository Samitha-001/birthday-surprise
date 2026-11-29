/* ===========================================================
   EDIT THESE TWO MESSAGES — this is the main thing you'll want
   to personalize.
   =========================================================== */
const letterMessage = `My dearest, happy birthday!

I just wanted to make something small to show you how much you mean to me.
Every memory in that gallery is one I treasure, and I can't wait to make
many more with you.

Here's to another year of us. I love you.`;

const finalMessage = "I love you more than words can say. Happy Birthday! ❤️";


/* ===========================================================
   Below this line is the logic that makes the page work.
   You don't need to change anything here unless you want to.
   =========================================================== */

// --- Helper: switch from one full-screen section to another ---
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// --- Screen 1: envelope tap opens it, then moves on ---
const envelope = document.getElementById('envelope');
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  setTimeout(() => showScreen('screen-greeting'), 700);
});

// --- Screen 2: tap the cake to "blow out" candles + confetti ---
const cake = document.querySelector('.cake');
let candlesBlown = false;
cake.addEventListener('click', () => {
  if (candlesBlown) return;
  candlesBlown = true;
  document.querySelectorAll('.candle').forEach(c => c.classList.add('blown'));
  launchConfetti();
});

function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#e91e63', '#f8bbd0', '#ff80ab', '#fff176', '#80deea'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

document.getElementById('to-gallery').addEventListener('click', () => {
  showScreen('screen-gallery');
});

document.getElementById('to-letter').addEventListener('click', () => {
  showScreen('screen-letter');
  typeLetter();
});

// --- Screen 4: typewriter effect for the letter ---
let letterTyped = false;
function typeLetter() {
  if (letterTyped) return; // only run once
  letterTyped = true;
  const el = document.getElementById('letter-text');
  let i = 0;
  function tick() {
    if (i <= letterMessage.length) {
      el.textContent = letterMessage.slice(0, i);
      i++;
      setTimeout(tick, 28);
    }
  }
  tick();
}

document.getElementById('to-gift').addEventListener('click', () => {
  showScreen('screen-gift');
});

// --- Screen 5: tap the gift box to reveal the final message ---
const giftBox = document.getElementById('gift-box');
giftBox.addEventListener('click', () => {
  giftBox.classList.add('open');
  const msg = document.getElementById('final-message');
  msg.textContent = finalMessage;
  setTimeout(() => msg.classList.add('show'), 400);
});

// --- Background music toggle (optional — works even with no file) ---
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
let playing = false;
musicBtn.addEventListener('click', () => {
  if (playing) {
    music.pause();
    musicBtn.textContent = '🔈';
  } else {
    music.play().catch(() => {
      // Browsers block autoplay with sound until the user interacts —
      // this click counts as that interaction, so it should work.
      // If there's no mp3 file yet, this will just silently fail.
    });
    musicBtn.textContent = '🔊';
  }
  playing = !playing;
});
