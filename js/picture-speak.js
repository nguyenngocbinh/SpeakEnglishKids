/* ============================================================
   SpeakEnglish Kids – Picture Speak
   Show emoji, child says the word, check with Speech Recognition
   ============================================================ */

(function () {
  'use strict';

  var NUM_PER_ROUND = 10;
  var words = [];
  var currentIdx = 0;
  var score = 0;
  var recognition = null;
  var isListening = false;

  // DOM
  var picNum     = document.getElementById('picNum');
  var picScore   = document.getElementById('picScore');
  var picCat     = document.getElementById('picCategory');
  var picStart   = document.getElementById('picStart');
  var container  = document.getElementById('pictureContainer');
  var picEmoji   = document.getElementById('picEmoji');
  var picHint    = document.getElementById('picHint');
  var micBtn     = document.getElementById('picMicBtn');
  var wave       = document.getElementById('picWave');
  var speechRes  = document.getElementById('picSpeechResult');
  var youSaid    = document.getElementById('picYouSaid');
  var feedback   = document.getElementById('picFeedback');
  var hintBtn    = document.getElementById('picHintBtn');
  var listenBtn  = document.getElementById('picListenBtn');
  var nextBtn    = document.getElementById('picNextBtn');
  var resultDiv  = document.getElementById('picResult');
  var resultEmoji= document.getElementById('picResultEmoji');
  var resultTitle= document.getElementById('picResultTitle');
  var finalScore = document.getElementById('picFinalScore');
  var playAgain  = document.getElementById('picPlayAgain');

  function getWords(cat) {
    var pool = cat === 'all' ? PICTURE_WORDS : PICTURE_WORDS.filter(function (w) { return w.category === cat; });
    return shuffleArray(pool).slice(0, NUM_PER_ROUND);
  }

  function startGame() {
    var cat = picCat ? picCat.value : 'all';
    words = getWords(cat);
    if (words.length === 0) return;
    currentIdx = 0;
    score = 0;
    picScore.textContent = '0';
    resultDiv.classList.add('hidden');
    container.style.display = '';
    showWord();
  }

  function showWord() {
    var w = words[currentIdx];
    picNum.textContent = currentIdx + 1;
    picEmoji.textContent = w.emoji;
    picHint.textContent = 'Say the name of this!';
    feedback.textContent = '';
    feedback.className = 'exercise-feedback';
    speechRes.classList.add('hidden');
    nextBtn.classList.add('hidden');
    hintBtn.classList.remove('hidden');
    wave.classList.add('hidden');
    micBtn.classList.remove('recording');
    isListening = false;
  }

  function checkAnswer(spoken) {
    var w = words[currentIdx];
    var correct = matchSpoken(spoken, w.word);
    youSaid.textContent = spoken || '(nothing)';
    speechRes.classList.remove('hidden');

    if (correct) {
      score++;
      picScore.textContent = score;
      feedback.textContent = '✅ Correct! It\'s "' + w.word + '"!';
      feedback.className = 'exercise-feedback feedback-correct';
      speakText('Correct! ' + w.word, 1);
    } else {
      feedback.textContent = '❌ Not quite. The answer is "' + w.word + '".';
      feedback.className = 'exercise-feedback feedback-wrong';
      speakText('The answer is ' + w.word, 0.9);
    }
    nextBtn.classList.remove('hidden');
    hintBtn.classList.add('hidden');
  }

  function nextWord() {
    currentIdx++;
    if (currentIdx >= words.length) {
      showResult();
    } else {
      showWord();
    }
  }

  function showResult() {
    container.style.display = 'none';
    finalScore.textContent = score;
    if (score >= 8) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Amazing Speaker!';
    } else if (score >= 5) {
      resultEmoji.textContent = '⭐';
      resultTitle.textContent = 'Good Job!';
    } else {
      resultEmoji.textContent = '💪';
      resultTitle.textContent = 'Keep Practicing!';
    }
    resultDiv.classList.remove('hidden');
  }

  // ── Mic button logic ──
  function startListening() {
    if (isListening) return;
    recognition = createRecognition({
      onResult: function (transcript) {
        isListening = false;
        wave.classList.add('hidden');
        micBtn.classList.remove('recording');
        checkAnswer(transcript);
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
    feedback.textContent = '';
  }

  // ── Event Listeners ──
  if (micBtn) micBtn.addEventListener('click', startListening);
  if (picStart) picStart.addEventListener('click', startGame);
  if (nextBtn) nextBtn.addEventListener('click', nextWord);
  if (playAgain) playAgain.addEventListener('click', startGame);
  if (hintBtn) hintBtn.addEventListener('click', function () {
    var w = words[currentIdx];
    if (w) {
      picHint.textContent = '💡 ' + w.hint;
    }
  });
  if (listenBtn) listenBtn.addEventListener('click', function () {
    var w = words[currentIdx];
    if (w) speakText(w.word, 0.8);
  });

  // Auto-start
  startGame();
})();
