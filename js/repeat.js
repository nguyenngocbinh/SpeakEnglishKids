/* ============================================================
   SpeakEnglish Kids – Repeat After Me
   Listen to sentence, repeat it, compare accuracy
   ============================================================ */

(function () {
  'use strict';

  var NUM_PER_ROUND = 10;
  var sentences = [];
  var currentIdx = 0;
  var score = 0;
  var recognition = null;
  var isListening = false;
  var answered = false;

  // DOM
  var repNum     = document.getElementById('repNum');
  var repScore   = document.getElementById('repScore');
  var repLevel   = document.getElementById('repLevel');
  var repStart   = document.getElementById('repStart');
  var container  = document.getElementById('repeatContainer');
  var repEmoji   = document.getElementById('repEmoji');
  var playBtn    = document.getElementById('repPlayBtn');
  var sentDiv    = document.getElementById('repSentence');
  var repText    = document.getElementById('repText');
  var micBtn     = document.getElementById('repMicBtn');
  var wave       = document.getElementById('repWave');
  var speechRes  = document.getElementById('repSpeechResult');
  var youSaid    = document.getElementById('repYouSaid');
  var accBar     = document.getElementById('repAccuracy');
  var accFill    = document.getElementById('repAccFill');
  var accPct     = document.getElementById('repAccPct');
  var feedback   = document.getElementById('repFeedback');
  var showBtn    = document.getElementById('repShowBtn');
  var nextBtn    = document.getElementById('repNextBtn');
  var resultDiv  = document.getElementById('repResult');
  var resultEmoji= document.getElementById('repResultEmoji');
  var resultTitle= document.getElementById('repResultTitle');
  var finalScore = document.getElementById('repFinalScore');
  var playAgain  = document.getElementById('repPlayAgain');

  function getSentences(level) {
    var pool = REPEAT_SENTENCES.filter(function (s) { return s.level === parseInt(level); });
    return shuffleArray(pool).slice(0, NUM_PER_ROUND);
  }

  function startGame() {
    var level = repLevel ? repLevel.value : '1';
    sentences = getSentences(level);
    if (sentences.length === 0) return;
    currentIdx = 0;
    score = 0;
    repScore.textContent = '0';
    resultDiv.classList.add('hidden');
    container.style.display = '';
    showSentence();
  }

  function showSentence() {
    var s = sentences[currentIdx];
    repNum.textContent = currentIdx + 1;
    repEmoji.textContent = s.emoji;
    repText.textContent = s.text;
    sentDiv.classList.add('hidden');
    feedback.textContent = '';
    feedback.className = 'exercise-feedback';
    speechRes.classList.add('hidden');
    accBar.classList.add('hidden');
    nextBtn.classList.add('hidden');
    showBtn.classList.remove('hidden');
    wave.classList.add('hidden');
    micBtn.classList.remove('recording');
    isListening = false;
    answered = false;
  }

  function checkRepeat(spoken) {
    if (answered) return;
    answered = true;
    var s = sentences[currentIdx];
    var acc = calcAccuracy(spoken, s.text);

    youSaid.textContent = spoken || '(nothing)';
    speechRes.classList.remove('hidden');

    // Show accuracy bar
    accBar.classList.remove('hidden');
    accFill.style.width = acc.pct + '%';
    accFill.className = 'accuracy-fill';
    if (acc.pct >= 80) accFill.classList.add('great');
    else if (acc.pct >= 50) accFill.classList.add('good');
    accPct.textContent = acc.pct + '%';

    // Show sentence text
    sentDiv.classList.remove('hidden');

    if (acc.pct >= 70) {
      score++;
      repScore.textContent = score;
      feedback.textContent = '✅ Great pronunciation! ' + acc.pct + '% accuracy';
      feedback.className = 'exercise-feedback feedback-correct';
    } else if (acc.pct >= 40) {
      feedback.textContent = '🔶 Good try! ' + acc.pct + '% accuracy. Listen and try again!';
      feedback.className = 'exercise-feedback feedback-partial';
    } else {
      feedback.textContent = '❌ Keep practicing! ' + acc.pct + '% accuracy';
      feedback.className = 'exercise-feedback feedback-wrong';
    }
    nextBtn.classList.remove('hidden');
    showBtn.classList.add('hidden');
  }

  function nextSentence() {
    currentIdx++;
    if (currentIdx >= sentences.length) {
      showResult();
    } else {
      showSentence();
    }
  }

  function showResult() {
    container.style.display = 'none';
    finalScore.textContent = score;
    if (score >= 8) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Perfect Pronunciation!';
    } else if (score >= 5) {
      resultEmoji.textContent = '⭐';
      resultTitle.textContent = 'Nice Repeating!';
    } else {
      resultEmoji.textContent = '💪';
      resultTitle.textContent = 'Keep Practicing!';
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
        checkRepeat(transcript);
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
    feedback.textContent = '';
  }

  // Events
  if (micBtn) micBtn.addEventListener('click', startListening);
  if (repStart) repStart.addEventListener('click', startGame);
  if (nextBtn) nextBtn.addEventListener('click', nextSentence);
  if (playAgain) playAgain.addEventListener('click', startGame);
  if (playBtn) playBtn.addEventListener('click', function () {
    var s = sentences[currentIdx];
    if (s) speakText(s.text, 0.85);
  });
  if (showBtn) showBtn.addEventListener('click', function () {
    sentDiv.classList.toggle('hidden');
  });

  startGame();
})();
