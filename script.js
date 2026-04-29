/* ============================================================
   script.js — Anniversary Website JavaScript
   
   This file handles:
   1. Floating rose petals in the hero section
   2. Smooth scroll on button click
   3. Typewriter effect for the letter
   4. Scroll-triggered fade-in for sections
   5. Surprise reveal with floating hearts
   6. Background music toggle
   ============================================================ */


/* ============================================================
   1. FLOATING PETALS (Hero Section Background)
   ============================================================ */

// The emojis used as petals — you can change these!
var petalEmojis = ['🌸', '🌷', '🌹', '✿', '❀'];

function createPetal() {
  var container = document.getElementById('petals-container');
  if (!container) return;

  var petal = document.createElement('div');
  petal.classList.add('petal');

  // Random emoji from the array
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];

  // Random horizontal position (0% – 100% of screen width)
  petal.style.left = Math.random() * 100 + 'vw';

  // Random size (0.8rem – 2rem)
  var size = 0.8 + Math.random() * 1.2;
  petal.style.fontSize = size + 'rem';

  // Random animation duration (5s – 12s)
  var duration = 5 + Math.random() * 7;
  petal.style.animationDuration = duration + 's';

  // Random delay so they don't all start at once
  petal.style.animationDelay = Math.random() * 4 + 's';

  // Random opacity
  petal.style.opacity = 0.4 + Math.random() * 0.4;

  container.appendChild(petal);

  // Remove petal from DOM after animation to keep it clean
  setTimeout(function() {
    petal.remove();
  }, (duration + 4) * 1000);
}

// Create a new petal every 800ms
setInterval(createPetal, 800);

// Start with a few petals immediately
for (var i = 0; i < 6; i++) {
  setTimeout(createPetal, i * 300);
}


/* ============================================================
   2. SMOOTH SCROLL (for the "Begin" button)
   ============================================================ */

function smoothScroll(event, targetId) {
  event.preventDefault();  // Stop default anchor jump
  var target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}


/* ============================================================
   3. TYPEWRITER EFFECT (Letter Section)
   
   The text is pulled from the hidden #full-letter div in HTML.
   It types one character at a time.
   
   SPEED: Change 'typingSpeed' to make it faster or slower.
   ============================================================ */

var typingSpeed = 28;       // Milliseconds per character (lower = faster)
var typingStarted = false;  // Prevents re-triggering if scrolled past multiple times

function startTypewriter() {
  if (typingStarted) return;
  typingStarted = true;

  // Get the full message from the hidden element
  var fullTextEl = document.getElementById('full-letter');
  var outputEl   = document.getElementById('typewriter-text');
  if (!fullTextEl || !outputEl) return;

  var fullText = fullTextEl.textContent.trim();
  var index = 0;

  function typeNextChar() {
    if (index < fullText.length) {
      outputEl.textContent += fullText[index];
      index++;
      setTimeout(typeNextChar, typingSpeed);
    } else {
      // Remove blinking cursor when done
      outputEl.style.setProperty('--cursor-display', 'none');
      outputEl.classList.add('done');
    }
  }

  typeNextChar();
}


/* ============================================================
   4. SCROLL-TRIGGERED FADE-IN
   
   Any element with class="reveal" will fade in
   when it enters the viewport while scrolling.
   ============================================================ */

// Add the 'reveal' class to section headings and key elements
document.addEventListener('DOMContentLoaded', function() {
  // Add reveal class to section content
  var revealTargets = document.querySelectorAll(
    '#letter .section-inner, #video-section .section-inner, #notes .section-inner, #surprise .section-inner'
  );
  revealTargets.forEach(function(el) {
    el.classList.add('reveal');
  });

  // Run the observer after a short delay
  setTimeout(setupScrollObserver, 200);
});

function setupScrollObserver() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Special: start typewriter when letter section is visible
        if (entry.target.closest('#letter')) {
          setTimeout(startTypewriter, 400);
        }
      }
    });
  }, {
    threshold: 0.15  // Trigger when 15% of element is visible
  });

  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });
}


/* ============================================================
   5. SURPRISE REVEAL + FLOATING HEARTS
   ============================================================ */

function revealSurprise() {
  // Show the hidden message
  var message = document.getElementById('surprise-message');
  if (message) {
    message.classList.remove('hidden');

    // Smooth scroll to message
    setTimeout(function() {
      message.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }

  // Launch floating hearts
  launchHearts();

  // Hide the button after clicking
  var btn = document.querySelector('.btn-surprise');
  if (btn) {
    btn.style.opacity = '0.5';
    btn.style.pointerEvents = 'none';
    btn.textContent = '💕 With all my love';
  }
}

function launchHearts() {
  var container = document.getElementById('hearts-container');
  if (!container) return;

  var heartEmojis = ['❤️', '🩷', '💕', '💖', '💝', '🌸'];

  // Create 30 hearts scattered across the section
  for (var i = 0; i < 30; i++) {
    (function(i) {
      setTimeout(function() {
        var heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

        // Random starting position
        heart.style.left = (5 + Math.random() * 90) + '%';
        heart.style.bottom = (10 + Math.random() * 40) + '%';

        // Random size
        heart.style.fontSize = (1 + Math.random() * 1.4) + 'rem';

        // Slight random horizontal drift
        heart.style.transform = 'translateX(' + (Math.random() * 60 - 30) + 'px)';

        container.appendChild(heart);

        // Remove after animation
        setTimeout(function() { heart.remove(); }, 3200);
      }, i * 90);
    })(i);
  }
}


/* ============================================================
   6. BACKGROUND MUSIC TOGGLE
   
   Place a file named 'music.mp3' in the same folder as index.html.
   Click the 🎵 button in the bottom-right to play/pause.
   ============================================================ */

var musicPlaying = false;

function toggleMusic() {
  var audio = document.getElementById('bg-music');
  var btn   = document.getElementById('music-btn');

  if (!audio) return;

  if (musicPlaying) {
    audio.pause();
    btn.textContent = '🎵';
    btn.title = 'Play Music';
    musicPlaying = false;
  } else {
    audio.play().then(function() {
      btn.textContent = '⏸';
      btn.title = 'Pause Music';
      musicPlaying = true;
    }).catch(function() {
      // Browser blocked autoplay — that's okay, user must click
      console.log('Music file not found or browser blocked autoplay.');
    });
  }
}
