/* ===================================================
   script.js — Valentine Msg Interactive Logic
   =================================================== */

// ─── Background music ────────────────────────────────
const music   = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let   musicStarted = false;

// Start music on first user interaction (required by browsers)
function startMusicOnce() {
    if (musicStarted) return;
    musicStarted = true;
    music.volume = 0.45;
    music.play().catch(() => {/* silently ignore if blocked */});
}

function toggleMusic() {
    if (!musicStarted) {
        startMusicOnce();
        return;
    }
    if (music.paused) {
        music.play();
        musicBtn.textContent = '🎵';
        musicBtn.classList.remove('muted');
    } else {
        music.pause();
        musicBtn.textContent = '🔇';
        musicBtn.classList.add('muted');
    }
}

// Auto-start as soon as the user touches anything on the page
document.addEventListener('click',     startMusicOnce, { once: true });
document.addEventListener('touchstart', startMusicOnce, { once: true });

// Pause when tab is hidden, resume when user comes back
document.addEventListener('visibilitychange', () => {
    if (!musicStarted) return;
    if (document.hidden) {
        music.pause();
    } else {
        // Only resume if they hadn't manually muted it
        if (!musicBtn.classList.contains('muted')) {
            music.play().catch(() => {});
        }
    }
});

// ─── Floating hearts on body background ───────────────
(function spawnBackgroundHearts() {
    const container = document.getElementById('hearts-bg');
    if (!container) return;

    const emojis = ['❤️', '💕', '💖', '💗', '💓', '🌹', '✨', '💌'];

    function createHeart() {
        const el = document.createElement('span');
        el.classList.add('floating-heart');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        const leftPct  = Math.random() * 100;
        const duration = 7 + Math.random() * 9;   // 7-16s
        const delay    = Math.random() * 8;         // 0-8s stagger
        const size     = 0.9 + Math.random() * 1.2; // 0.9-2.1rem

        el.style.left        = leftPct + '%';
        el.style.fontSize    = size + 'rem';
        el.style.animationDuration = duration + 's';
        el.style.animationDelay   = delay + 's';

        container.appendChild(el);

        // Remove after animation ends to avoid DOM bloat
        setTimeout(() => el.remove(), (duration + delay) * 1000 + 500);
    }

    // Spawn one immediately then every 800ms
    createHeart();
    setInterval(createHeart, 800);
})();


// ─── Sparkles on screen-1 & screen-2 ──────────────────
(function initSparkles() {
    ['sparkles-1', 'sparkles-2'].forEach(id => {
        const container = document.getElementById(id);
        if (!container) return;

        for (let i = 0; i < 14; i++) {
            const s = document.createElement('div');
            s.classList.add('sparkle');
            s.style.left   = Math.random() * 100 + '%';
            s.style.top    = Math.random() * 100 + '%';
            s.style.width  = (4 + Math.random() * 6) + 'px';
            s.style.height = s.style.width;
            s.style.animationDelay    = (Math.random() * 3) + 's';
            s.style.animationDuration = (1.5 + Math.random() * 2) + 's';
            const hue = 320 + Math.random() * 40;
            s.style.background = `hsl(${hue}, 90%, 65%)`;
            container.appendChild(s);
        }
    });
})();


// ─── Screen navigation ────────────────────────────────
function nextScreen(id) {
    // Outgoing screen
    const current = document.querySelector('.screen.active');
    if (current) {
        current.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        current.style.opacity    = '0';
        current.style.transform  = 'translateY(-20px) scale(0.97)';

        setTimeout(() => {
            current.classList.remove('active');
            current.style.opacity   = '';
            current.style.transform = '';
        }, 420);
    }

    // Incoming screen — slight delay so outgoing exits first
    setTimeout(() => {
        const next = document.getElementById('screen-' + id);
        if (!next) return;
        next.classList.add('active');

        // Extra burst for finale
        if (id === 9) launchFinaleHearts();
    }, 320);
}


// ─── High-five / Hug loader ───────────────────────────
function triggerHug() {
    nextScreen(6);
    let progress = 0;
    const bar  = document.getElementById('hug-progress');
    const text = document.getElementById('hug-text');

    // Reset in case of replay
    bar.style.width  = '0%';
    text.textContent = '0%';

    const interval = setInterval(() => {
        progress += 2;
        bar.style.width  = progress + '%';
        text.textContent = progress + '%';

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => nextScreen(7), 600);
        }
    }, 50);
}



// ─── Finale burst of hearts ───────────────────────────
function launchFinaleHearts() {
    const container = document.getElementById('finale-hearts');
    if (!container) return;

    const emojis = ['❤️', '💖', '💗', '🌹', '💕', '✨', '💌', '💓', '🥀', '💝'];

    for (let i = 0; i < 28; i++) {
        const el = document.createElement('span');
        el.style.cssText = `
            position: absolute;
            font-size: ${0.9 + Math.random() * 1.6}rem;
            left: ${Math.random() * 100}%;
            bottom: -40px;
            animation: riseUp ${5 + Math.random() * 6}s linear ${Math.random() * 3}s both;
            opacity: 0;
            pointer-events: none;
        `;
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        container.appendChild(el);

        // Clean up after animation
        setTimeout(() => el.remove(), 12000);
    }
}