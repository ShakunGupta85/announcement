// ===== Theme Switcher =====
const themeButtons = document.querySelectorAll('.theme-btn');
const body = document.body;

themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.theme;
    body.className = `theme-${theme}`;
    themeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ===== Floating Hearts & Musical Notes =====
function createFloatingElements() {
  const heartsContainer = document.getElementById('hearts');
  const notesContainer = document.getElementById('notes');
  const heartEmojis = ['💕', '💗', '💖', '💓', '💞', '❤️'];
  const noteEmojis = ['🎵', '🎶', '🎼', '✦', '✧'];

  function spawn(container, emojis, count) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = container === heartsContainer ? 'heart' : 'note';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.animationDuration = (8 + Math.random() * 12) + 's';
      el.style.animationDelay = Math.random() * 8 + 's';
      el.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
      container.appendChild(el);
    }
  }

  spawn(heartsContainer, heartEmojis, 12);
  spawn(notesContainer, noteEmojis, 8);
}

createFloatingElements();

// ===== Simple Confetti =====
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let confettiPieces = [];
let confettiActive = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createConfetti() {
  const colors = ['#e91e8c', '#f48fb1', '#ce93d8', '#90caf9', '#ffe082', '#a5d6a7', '#ffcc80'];
  confettiPieces = [];
  for (let i = 0; i < 120; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: -1.5 + Math.random() * 3,
      rotation: Math.random() * 360,
      rotSpeed: -4 + Math.random() * 8
    });
  }
  confettiActive = true;
  requestAnimationFrame(updateConfetti);
}

function updateConfetti() {
  if (!confettiActive) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let stillFalling = false;

  confettiPieces.forEach(p => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;

    if (p.y < canvas.height + 20) stillFalling = true;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });

  if (stillFalling) {
    requestAnimationFrame(updateConfetti);
  } else {
    confettiActive = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// Launch confetti on load
setTimeout(createConfetti, 600);

// ===== Soft Lullaby using Web Audio API =====
let audioCtx = null;
let isPlaying = false;
let oscillators = [];
let gainNodes = [];

const playBtn = document.getElementById('playMusic');
const stopBtn = document.getElementById('stopMusic');

// Simple gentle melody notes (frequencies in Hz) - a soft lullaby-ish sequence
const melody = [
  { freq: 261.63, dur: 0.6 }, // C4
  { freq: 293.66, dur: 0.6 }, // D4
  { freq: 329.63, dur: 0.8 }, // E4
  { freq: 293.66, dur: 0.5 }, // D4
  { freq: 261.63, dur: 0.7 }, // C4
  { freq: 220.00, dur: 0.9 }, // A3
  { freq: 246.94, dur: 0.6 }, // B3
  { freq: 261.63, dur: 1.1 }, // C4
  { freq: 329.63, dur: 0.6 }, // E4
  { freq: 349.23, dur: 0.6 }, // F4
  { freq: 392.00, dur: 0.9 }, // G4
  { freq: 349.23, dur: 0.5 }, // F4
  { freq: 329.63, dur: 0.7 }, // E4
  { freq: 293.66, dur: 1.0 }, // D4
];

function playNote(freq, startTime, duration, volume = 0.12) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.value = freq;

  // Soft envelope
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);

  oscillators.push(osc);
  gainNodes.push(gain);
}

function playMelody() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  // Stop any previous
  stopMelody();

  isPlaying = true;
  playBtn.style.display = 'none';
  stopBtn.style.display = 'inline-flex';

  let currentTime = audioCtx.currentTime + 0.1;
  const loopMelody = () => {
    if (!isPlaying) return;

    melody.forEach(note => {
      playNote(note.freq, currentTime, note.dur);
      currentTime += note.dur * 0.85; // slight overlap for smoothness
    });

    // Soft pause then loop
    currentTime += 1.2;
    setTimeout(() => {
      if (isPlaying) loopMelody();
    }, (currentTime - audioCtx.currentTime) * 1000);
  };

  loopMelody();
}

function stopMelody() {
  isPlaying = false;
  oscillators.forEach(o => {
    try { o.stop(); } catch (e) {}
  });
  oscillators = [];
  gainNodes = [];
  playBtn.style.display = 'inline-flex';
  stopBtn.style.display = 'none';
}

playBtn.addEventListener('click', playMelody);
stopBtn.addEventListener('click', stopMelody);

// Also trigger a small confetti burst when music starts
playBtn.addEventListener('click', () => {
  if (!confettiActive) createConfetti();
});
