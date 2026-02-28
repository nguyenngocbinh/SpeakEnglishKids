/* ============================================================
   SpeakEnglish Kids – Read Aloud
   Display text, child reads it aloud, system scores accuracy
   ============================================================ */

(function () {
  'use strict';

  var NUM_PER_ROUND = 5;
  var texts = [];
  var currentIdx = 0;
  var score = 0;
  var recognition = null;
  var isListening = false;
  var answered = false;

  // DOM
  var raNum      = document.getElementById('raNum');
  var raTotal    = document.getElementById('raTotal');
  var raScore    = document.getElementById('raScore');
  var raLevel    = document.getElementById('raLevel');
  var raStart    = document.getElementById('raStart');
  var container  = document.getElementById('readAloudContainer');
  var raEmoji    = document.getElementById('raEmoji');
  var raTitle    = document.getElementById('raTitle');
  var raText     = document.getElementById('raText');
  var listenBtn  = document.getElementById('raListenBtn');
  var micBtn     = document.getElementById('raMicBtn');
  var wave       = document.getElementById('raWave');
  var speechRes  = document.getElementById('raSpeechResult');
  var youSaid    = document.getElementById('raYouSaid');
  var accBar     = document.getElementById('raAccuracy');
  var accFill    = document.getElementById('raAccFill');
  var accPct     = document.getElementById('raAccPct');
  var compareDiv = document.getElementById('raCompare');
  var feedback   = document.getElementById('raFeedback');
  var nextBtn    = document.getElementById('raNextBtn');
  var resultDiv  = document.getElementById('raResult');
  var resultEmoji= document.getElementById('raResultEmoji');
  var resultTitle= document.getElementById('raResultTitle');
  var finalScore = document.getElementById('raFinalScore');
  var finalTotal = document.getElementById('raFinalTotal');
  var playAgain  = document.getElementById('raPlayAgain');

  function getTexts(level) {
    var pool = READ_ALOUD_TEXTS.filter(function (t) { return t.level === parseInt(level); });
    return shuffleArray(pool).slice(0, NUM_PER_ROUND);
  }

  function startGame() {
    var level = raLevel ? raLevel.value : '1';
    texts = getTexts(level);
    if (texts.length === 0) return;
    currentIdx = 0;
    score = 0;
    raScore.textContent = '0';
    raTotal.textContent = texts.length;
    finalTotal.textContent = texts.length;
    resultDiv.classList.add('hidden');
    container.style.display = '';
    showText();
  }

  function showText() {
    var t = texts[currentIdx];
    raNum.textContent = currentIdx + 1;
    raEmoji.textContent = t.emoji;
    raTitle.textContent = t.title;
    raText.textContent = t.text;
    feedback.textContent = '';
    feedback.className = 'exercise-feedback';
    speechRes.classList.add('hidden');
    accBar.classList.add('hidden');
    compareDiv.classList.add('hidden');
    compareDiv.innerHTML = '';
    nextBtn.classList.add('hidden');
    wave.classList.add('hidden');
    micBtn.classList.remove('recording');
    isListening = false;
    answered = false;
  }

  function checkReading(spoken) {
    if (answered) return;
    answered = true;
    var t = texts[currentIdx];
    var acc = calcAccuracy(spoken, t.text);

    youSaid.textContent = spoken || '(nothing)';
    speechRes.classList.remove('hidden');

    // Accuracy bar
    accBar.classList.remove('hidden');
    accFill.style.width = acc.pct + '%';
    accFill.className = 'accuracy-fill';
    if (acc.pct >= 80) accFill.classList.add('great');
    else if (acc.pct >= 50) accFill.classList.add('good');
    accPct.textContent = acc.pct + '%';

    // Word-by-word comparison
    compareDiv.classList.remove('hidden');
    compareDiv.innerHTML = '';
    acc.details.forEach(function (d) {
      var span = document.createElement('span');
      span.className = 'ra-word ' + (d.status === 'correct' ? 'correct' : 'wrong');
      span.textContent = d.word;
      compareDiv.appendChild(span);
    });

    if (acc.pct >= 70) {
      score++;
      raScore.textContent = score;
      feedback.textContent = '✅ Great reading! ' + acc.pct + '% accuracy';
      feedback.className = 'exercise-feedback feedback-correct';
    } else if (acc.pct >= 40) {
      feedback.textContent = '🔶 Good try! ' + acc.pct + '% accuracy';
      feedback.className = 'exercise-feedback feedback-partial';
    } else {
      feedback.textContent = '❌ Keep practicing! ' + acc.pct + '% accuracy';
      feedback.className = 'exercise-feedback feedback-wrong';
    }
    nextBtn.classList.remove('hidden');
  }

  function nextText() {
    currentIdx++;
    if (currentIdx >= texts.length) {
      showResult();
    } else {
      showText();
    }
  }

  function showResult() {
    container.style.display = 'none';
    finalScore.textContent = score;
    if (score >= texts.length - 1) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Excellent Reader!';
    } else if (score >= texts.length / 2) {
      resultEmoji.textContent = '⭐';
      resultTitle.textContent = 'Good Reading!';
    } else {
      resultEmoji.textContent = '💪';
      resultTitle.textContent = 'Keep Reading!';
    }
    resultDiv.classList.remove('hidden');
  }

  function startListening() {
    if (isListening) return;
    answered = false;
    recognition = createRecognition({
      onResult: function (transcript) {
        isListening = false;
        wave.classList.add('hidden');
        micBtn.classList.remove('recording');
        checkReading(transcript);
      },
      onEnd: function () {
        isListening = false;
        wave.classList.add('hidden');
        micBtn.classList.remove('recording');
      },
      onError: function () {
        isListening = false;
        wave.classList.add('hidden');
        micBtn.classList.remove('recording');
        feedback.textContent = '🎙️ Could not hear you. Try again!';
        feedback.className = 'exercise-feedback feedback-partial';
      }
    });
    if (!recognition) return;
    isListening = true;
    recognition.start();
    micBtn.classList.add('recording');
    wave.classList.remove('hidden');
    speechRes.classList.add('hidden');
    accBar.classList.add('hidden');
    compareDiv.classList.add('hidden');
    feedback.textContent = '';
  }

  // Events
  if (micBtn) micBtn.addEventListener('click', startListening);
  if (raStart) raStart.addEventListener('click', startGame);
  if (nextBtn) nextBtn.addEventListener('click', nextText);
  if (playAgain) playAgain.addEventListener('click', startGame);
  if (listenBtn) listenBtn.addEventListener('click', function () {
    var t = texts[currentIdx];
    if (t) speakText(t.text, 0.8);
  });

  startGame();
})();
