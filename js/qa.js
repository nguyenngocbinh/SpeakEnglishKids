/* ============================================================
   SpeakEnglish Kids – Quick Q&A
   System asks questions, child speaks the answer
   ============================================================ */

(function () {
  'use strict';

  var NUM_PER_ROUND = 10;
  var questions = [];
  var currentIdx = 0;
  var score = 0;
  var recognition = null;
  var isListening = false;
  var answered = false;

  // DOM
  var qaNum      = document.getElementById('qaNum');
  var qaScore    = document.getElementById('qaScore');
  var qaStart    = document.getElementById('qaStart');
  var container  = document.getElementById('qaContainer');
  var qaEmoji    = document.getElementById('qaEmoji');
  var qaQuestion = document.getElementById('qaQuestion');
  var listenBtn  = document.getElementById('qaListenBtn');
  var micBtn     = document.getElementById('qaMicBtn');
  var wave       = document.getElementById('qaWave');
  var speechRes  = document.getElementById('qaSpeechResult');
  var youSaid    = document.getElementById('qaYouSaid');
  var feedback   = document.getElementById('qaFeedback');
  var hintBtn    = document.getElementById('qaHintBtn');
  var nextBtn    = document.getElementById('qaNextBtn');
  var resultDiv  = document.getElementById('qaResult');
  var resultEmoji= document.getElementById('qaResultEmoji');
  var resultTitle= document.getElementById('qaResultTitle');
  var finalScore = document.getElementById('qaFinalScore');
  var playAgain  = document.getElementById('qaPlayAgain');

  function startGame() {
    questions = shuffleArray(QA_QUESTIONS).slice(0, NUM_PER_ROUND);
    currentIdx = 0;
    score = 0;
    qaScore.textContent = '0';
    resultDiv.classList.add('hidden');
    container.style.display = '';
    showQuestion();
  }

  function showQuestion() {
    var q = questions[currentIdx];
    qaNum.textContent = currentIdx + 1;
    qaEmoji.textContent = q.emoji;
    qaQuestion.textContent = q.question;
    feedback.textContent = '';
    feedback.className = 'exercise-feedback';
    speechRes.classList.add('hidden');
    nextBtn.classList.add('hidden');
    hintBtn.classList.remove('hidden');
    wave.classList.add('hidden');
    micBtn.classList.remove('recording');
    isListening = false;
    answered = false;

    // Auto-speak question
    setTimeout(function () { speakText(q.question, 0.9); }, 400);
  }

  function checkAnswer(spoken) {
    if (answered) return;
    answered = true;
    var q = questions[currentIdx];
    var correct = matchAnyAnswer(spoken, q.answer);

    youSaid.textContent = spoken || '(nothing)';
    speechRes.classList.remove('hidden');

    if (correct) {
      score++;
      qaScore.textContent = score;
      feedback.textContent = '✅ Correct! Great answer!';
      feedback.className = 'exercise-feedback feedback-correct';
      speakText('Correct!', 1);
    } else {
      feedback.textContent = '❌ The answer is: "' + q.answer[0] + '"';
      feedback.className = 'exercise-feedback feedback-wrong';
      speakText('The answer is ' + q.answer[0], 0.9);
    }
    nextBtn.classList.remove('hidden');
    hintBtn.classList.add('hidden');
  }

  function nextQuestion() {
    currentIdx++;
    if (currentIdx >= questions.length) {
      showResult();
    } else {
      showQuestion();
    }
  }

  function showResult() {
    container.style.display = 'none';
    finalScore.textContent = score;
    if (score >= 8) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Super Smart!';
    } else if (score >= 5) {
      resultEmoji.textContent = '⭐';
      resultTitle.textContent = 'Good Answers!';
    } else {
      resultEmoji.textContent = '💪';
      resultTitle.textContent = 'Keep Trying!';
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

  // Events
  if (micBtn) micBtn.addEventListener('click', startListening);
  if (qaStart) qaStart.addEventListener('click', startGame);
  if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
  if (playAgain) playAgain.addEventListener('click', startGame);
  if (listenBtn) listenBtn.addEventListener('click', function () {
    var q = questions[currentIdx];
    if (q) speakText(q.question, 0.85);
  });
  if (hintBtn) hintBtn.addEventListener('click', function () {
    var q = questions[currentIdx];
    if (q) {
      feedback.textContent = '💡 Hint: The answer starts with "' + q.answer[0].charAt(0).toUpperCase() + '..."';
      feedback.className = 'exercise-feedback feedback-partial';
    }
  });

  startGame();
})();
