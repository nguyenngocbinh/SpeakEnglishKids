/* ============================================================
   SpeakEnglish Kids – Main JS
   Navigation, Speech API utilities, common helpers
   ============================================================ */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────────────────
     Speech API Setup & Utilities
     ────────────────────────────────────────────────────────── */

  // Check browser support
  var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var hasSpeechRecog = !!SpeechRecognition;
  var hasSpeechSynth = 'speechSynthesis' in window;

  // Show warning modal if not supported
  if (!hasSpeechRecog) {
    var modal = document.getElementById('noSpeechModal');
    if (modal) modal.classList.remove('hidden');
    var closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.addEventListener('click', function () { modal.classList.add('hidden'); });
  }

  // ── Text-to-Speech ──
  window.speakText = function (text, rate, onEnd) {
    if (!hasSpeechSynth) return;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate || 0.9;
    utter.pitch = 1.1;
    // Try to get a good English voice
    var voices = speechSynthesis.getVoices();
    var engVoice = voices.find(function (v) { return v.lang.startsWith('en') && v.name.includes('Female'); })
      || voices.find(function (v) { return v.lang.startsWith('en-US'); })
      || voices.find(function (v) { return v.lang.startsWith('en'); });
    if (engVoice) utter.voice = engVoice;
    if (onEnd) utter.onend = onEnd;
    speechSynthesis.speak(utter);
  };

  // Pre-load voices (some browsers need this)
  if (hasSpeechSynth) {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = function () { speechSynthesis.getVoices(); };
  }

  // ── Speech Recognition helper ──
  // Returns a recognition instance with handlers configured
  // Callbacks: onResult(transcript), onEnd(), onError(err)
  window.createRecognition = function (opts) {
    if (!hasSpeechRecog) return null;
    var recog = new SpeechRecognition();
    recog.lang = 'en-US';
    recog.interimResults = false;
    recog.maxAlternatives = 3;
    recog.continuous = opts && opts.continuous ? true : false;

    if (opts && opts.onResult) {
      recog.onresult = function (e) {
        var results = [];
        for (var i = 0; i < e.results.length; i++) {
          for (var j = 0; j < e.results[i].length; j++) {
            results.push(e.results[i][j].transcript.trim().toLowerCase());
          }
        }
        opts.onResult(results[0], results);
      };
    }
    if (opts && opts.onEnd) recog.onend = opts.onEnd;
    if (opts && opts.onError) recog.onerror = opts.onError;

    return recog;
  };

  // ── Matching helper ──
  // Checks if spoken text matches expected (fuzzy)
  window.matchSpoken = function (spoken, expected) {
    if (!spoken || !expected) return false;
    var s = spoken.toLowerCase().trim();
    var e = expected.toLowerCase().trim();
    if (s === e) return true;
    // Remove punctuation
    s = s.replace(/[^a-z0-9\s]/g, '');
    e = e.replace(/[^a-z0-9\s]/g, '');
    if (s === e) return true;
    // Check if expected is contained in spoken
    if (s.includes(e) || e.includes(s)) return true;
    return false;
  };

  // ── Check if any of the accepted answers matches ──
  window.matchAnyAnswer = function (spoken, acceptList) {
    if (!spoken || !acceptList) return false;
    var s = spoken.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
    for (var i = 0; i < acceptList.length; i++) {
      var a = acceptList[i].toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
      if (s === a || s.includes(a) || a.includes(s)) return true;
    }
    return false;
  };

  // ── Calculate sentence accuracy (word-by-word) ──
  window.calcAccuracy = function (spoken, expected) {
    var sWords = spoken.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    var eWords = expected.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    if (eWords.length === 0) return { pct: 0, matched: 0, total: 0, details: [] };
    var matched = 0;
    var details = [];
    for (var i = 0; i < eWords.length; i++) {
      var found = sWords.indexOf(eWords[i]);
      if (found !== -1) {
        matched++;
        details.push({ word: eWords[i], status: 'correct' });
        sWords.splice(found, 1);
      } else {
        details.push({ word: eWords[i], status: 'wrong' });
      }
    }
    return { pct: Math.round((matched / eWords.length) * 100), matched: matched, total: eWords.length, details: details };
  };

  // ── Shuffle array ──
  window.shuffleArray = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  /* ──────────────────────────────────────────────────────────
     Navigation
     ────────────────────────────────────────────────────────── */

  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () { navLinks.classList.toggle('open'); });
    navLinks.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () { navLinks.classList.remove('open'); });
    });
  }

  // Active nav on scroll
  var sections = ['hero', 'exercises'];
  var navAnchors = document.querySelectorAll('.nav-link[data-section]');
  function onScroll() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    var active = sections[0];
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + window.pageYOffset - 120 <= scrollY) active = id;
    });
    navAnchors.forEach(function (a) { a.classList.toggle('active', a.dataset.section === active); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Game tab switching
  var gameSelector = document.querySelector('.game-selector');
  var gamePanels = document.querySelectorAll('.game-panel');

  if (gameSelector) {
    gameSelector.addEventListener('click', function (e) {
      var tab = e.target.closest('.game-tab');
      if (!tab) return;
      document.querySelectorAll('.game-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var target = tab.dataset.game;
      gamePanels.forEach(function (panel) {
        panel.classList.toggle('active', panel.id === 'game-' + target);
      });
      // Stop any ongoing speech
      if (hasSpeechSynth) speechSynthesis.cancel();
    });
  }

  /* ──────────────────────────────────────────────────────────
     Mic Permission Banner
     ────────────────────────────────────────────────────────── */
  var micBanner = document.getElementById('micBanner');
  var micAllow = document.getElementById('micAllow');
  var micClose = document.getElementById('micClose');

  // Show banner on first load if mic permission not known
  if (hasSpeechRecog && micBanner) {
    // Check if already allowed
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'microphone' }).then(function (perm) {
        if (perm.state === 'prompt') micBanner.classList.remove('hidden');
      }).catch(function () {
        micBanner.classList.remove('hidden');
      });
    } else {
      micBanner.classList.remove('hidden');
    }
  }

  if (micAllow) {
    micAllow.addEventListener('click', function () {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        micBanner.classList.add('hidden');
      }).catch(function () {
        micBanner.classList.add('hidden');
      });
    });
  }
  if (micClose) micClose.addEventListener('click', function () { micBanner.classList.add('hidden'); });

})();
