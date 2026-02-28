/* ============================================================
   SpeakEnglish Kids – Speed Challenge
   Say as many words as possible within a time limit
   ============================================================ */

(function () {
  'use strict';

  var words = [];
  var currentIdx = 0;
  var correctCount = 0;
  var totalShown = 0;
  var timeLeft = 30;
  var maxTime = 30;
  var timer = null;
  var recognition = null;
  var isRunning = false;

  // DOM
  var speedTimer   = document.getElementById('speedTimer');
  var speedCorrect = document.getElementById('speedCorrect');
  var speedTotal   = document.getElementById('speedTotal');
  var speedTimeSel = document.getElementById('speedTime');
  var speedStartBtn= document.getElementById('speedStart');
  var container    = document.getElementById('speedContainer');
  var readyDiv     = document.getElementById('speedReady');
  var gameDiv      = document.getElementById('speedGame');
  var goBtn        = document.getElementById('speedGoBtn');
  var speedEmoji   = document.getElementById('speedEmoji');
  var speedHint    = document.getElementById('speedHint');
  var speedWave    = document.getElementById('speedWave');
  var speechRes    = document.getElementById('speedSpeechResult');
  var youSaid      = document.getElementById('speedYouSaid');
  var feedback     = document.getElementById('speedFeedback');
  var resultDiv    = document.getElementById('speedResult');
  var resultEmoji  = document.getElementById('speedResultEmoji');
  var resultTitle  = document.getElementById('speedResultTitle');
  var finalCorrect = document.getElementById('speedFinalCorrect');
  var finalTime    = document.getElementById('speedFinalTime');
  var playAgain    = document.getElementById('speedPlayAgain');

  function prepareGame() {
    maxTime = parseInt(speedTimeSel ? speedTimeSel.value : '30');
    timeLeft = maxTime;
    speedTimer.textContent = timeLeft;
    speedCorrect.textContent = '0';
    speedTotal.textContent = '0';
    correctCount = 0;
    totalShown = 0;
    currentIdx = 0;
    isRunning = false;
    words = shuffleArray(SPEED_WORDS);
    resultDiv.classList.add('hidden');
    container.style.display = '';
    readyDiv.classList.remove('hidden');
    gameDiv.classList.add('hidden');
    feedback.textContent = '';
    if (recognition) { try { recognition.abort(); } catch(e){} }
  }

  function startGame() {
    readyDiv.classList.add('hidden');
    gameDiv.classList.remove('hidden');
    isRunning = true;
    showWord();
    startTimer();
    startContinuousListening();
  }

  function showWord() {
    if (currentIdx >= words.length) {
      words = shuffleArray(SPEED_WORDS);
      currentIdx = 0;
    }
    var w = words[currentIdx];
    speedEmoji.textContent = w.emoji;
    speedHint.textContent = '';
    totalShown++;
    speedTotal.textContent = totalShown;
    feedback.textContent = '';
    feedback.className = 'exercise-feedback';
  }

  function startTimer() {
    timer = setInterval(function () {
      timeLeft--;
      speedTimer.textContent = timeLeft;
      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }

  function startContinuousListening() {
    if (!isRunning) return;
    recognition = createRecognition({
      continuous: true,
      onResult: function (transcript) {
        if (!isRunning) return;
        var w = words[currentIdx];
        youSaid.textContent = transcript;
        if (matchSpoken(transcript, w.word)) {
          correctCount++;
          speedCorrect.textContent = correctCount;
          feedback.textContent = '✅ ' + w.word + '!';
          feedback.className = 'exercise-feedback feedback-correct';
          currentIdx++;
          setTimeout(function () {
            if (isRunning) showWord();
          }, 300);
        } else {
          feedback.textContent = '🔄 Try again!';
          feedback.className = 'exercise-feedback feedback-partial';
        }
      },
      onEnd: function () {
        // Restart if game still running
        if (isRunning) {
          try { recognition.start(); } catch(e) {
            setTimeout(function () {
              if (isRunning) startContinuousListening();
            }, 200);
          }
        }
      },
      onError: function (e) {
        if (isRunning && e && e.error !== 'aborted') {
          setTimeout(function () {
            if (isRunning) startContinuousListening();
          }, 500);
        }
      }
    });
    if (recognition) {
      try { recognition.start(); } catch(e) {}
    }
  }

  function endGame() {
    isRunning = false;
    clearInterval(timer);
    if (recognition) { try { recognition.abort(); } catch(e){} }
    container.style.display = 'none';
    finalCorrect.textContent = correctCount;
    finalTime.textContent = maxTime;
    if (correctCount >= 15) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Speed Master!';
    } else if (correctCount >= 8) {
      resultEmoji.textContent = '⚡';
      resultTitle.textContent = 'Fast Speaker!';
    } else {
      resultEmoji.textContent = '💪';
      resultTitle.textContent = 'Getting Faster!';
    }
    resultDiv.classList.remove('hidden');
  }

  // Events
  if (speedStartBtn) speedStartBtn.addEventListener('click', prepareGame);
  if (goBtn) goBtn.addEventListener('click', startGame);
  if (playAgain) playAgain.addEventListener('click', prepareGame);

  prepareGame();
})();
