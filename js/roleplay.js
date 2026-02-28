/* ============================================================
   SpeakEnglish Kids – Roleplay
   Interactive dialogue scenarios with speech recognition
   ============================================================ */

(function () {
  'use strict';

  var scenario = null;
  var dialogueIdx = 0;
  var childSteps = 0;
  var childCorrect = 0;
  var recognition = null;
  var isListening = false;

  // DOM
  var rpStep     = document.getElementById('rpStep');
  var rpTotal    = document.getElementById('rpTotal');
  var rpScenario = document.getElementById('rpScenario');
  var rpStartBtn = document.getElementById('rpStart');
  var container  = document.getElementById('roleplayContainer');
  var rpEmoji    = document.getElementById('rpEmoji');
  var rpTitle    = document.getElementById('rpTitle');
  var rpDesc     = document.getElementById('rpDesc');
  var rpChat     = document.getElementById('rpChat');
  var rpInput    = document.getElementById('rpInput');
  var rpHint     = document.getElementById('rpHint');
  var micBtn     = document.getElementById('rpMicBtn');
  var wave       = document.getElementById('rpWave');
  var speechRes  = document.getElementById('rpSpeechResult');
  var youSaid    = document.getElementById('rpYouSaid');
  var feedback   = document.getElementById('rpFeedback');
  var resultDiv  = document.getElementById('rpResult');
  var resultEmoji= document.getElementById('rpResultEmoji');
  var resultTitle= document.getElementById('rpResultTitle');
  var resultStats= document.getElementById('rpResultStats');
  var playAgain  = document.getElementById('rpPlayAgain');

  // Populate scenario selector
  function populateSelector() {
    if (!rpScenario) return;
    rpScenario.innerHTML = '';
    ROLEPLAY_SCENARIOS.forEach(function (s, i) {
      var opt = document.createElement('option');
      opt.value = i;
      opt.textContent = s.emoji + ' ' + s.title;
      rpScenario.appendChild(opt);
    });
  }

  function startRoleplay() {
    var idx = rpScenario ? parseInt(rpScenario.value) : 0;
    scenario = ROLEPLAY_SCENARIOS[idx];
    if (!scenario) return;
    dialogueIdx = 0;
    childSteps = 0;
    childCorrect = 0;

    // Count child steps
    scenario.dialogue.forEach(function (d) { if (d.role === 'child') childSteps++; });

    rpEmoji.textContent = scenario.emoji;
    rpTitle.textContent = scenario.title;
    rpDesc.textContent = scenario.description;
    rpChat.innerHTML = '';
    rpInput.classList.add('hidden');
    rpTotal.textContent = childSteps;
    rpStep.textContent = '0';
    feedback.textContent = '';
    feedback.className = 'exercise-feedback';
    speechRes.classList.add('hidden');

    resultDiv.classList.add('hidden');
    container.style.display = '';

    // Start dialogue
    setTimeout(function () { advanceDialogue(); }, 500);
  }

  function advanceDialogue() {
    if (dialogueIdx >= scenario.dialogue.length) {
      finishRoleplay();
      return;
    }

    var line = scenario.dialogue[dialogueIdx];

    if (line.role === 'system') {
      // System speaks
      addBubble(line.text, 'system');
      speakText(line.text, 0.9, function () {
        dialogueIdx++;
        advanceDialogue();
      });
    } else if (line.role === 'child') {
      // Wait for child's response
      rpInput.classList.remove('hidden');
      rpHint.textContent = '💡 ' + line.hint;
      wave.classList.add('hidden');
      micBtn.classList.remove('recording');
      speechRes.classList.add('hidden');
      feedback.textContent = '';
      isListening = false;
      rpStep.textContent = parseInt(rpStep.textContent) + 1;
      scrollChat();
    }
  }

  function addBubble(text, role) {
    var div = document.createElement('div');
    div.className = 'rp-bubble ' + role;
    div.textContent = (role === 'system' ? '🤖 ' : '🧒 ') + text;
    rpChat.appendChild(div);
    scrollChat();
  }

  function scrollChat() {
    setTimeout(function () { rpChat.scrollTop = rpChat.scrollHeight; }, 100);
  }

  function handleChildResponse(spoken) {
    var line = scenario.dialogue[dialogueIdx];
    var accepted = matchAnyAnswer(spoken, line.accept);

    youSaid.textContent = spoken || '(nothing)';
    speechRes.classList.remove('hidden');

    if (accepted) {
      childCorrect++;
      addBubble(spoken, 'child');
      feedback.textContent = '✅ Great response!';
      feedback.className = 'exercise-feedback feedback-correct';
    } else {
      addBubble(spoken, 'child error');
      feedback.textContent = '🔶 OK! Try something like: "' + line.hint.replace('Say ', '').replace(/"/g, '') + '"';
      feedback.className = 'exercise-feedback feedback-partial';
    }

    rpInput.classList.add('hidden');
    dialogueIdx++;
    setTimeout(function () { advanceDialogue(); }, 1500);
  }

  function finishRoleplay() {
    container.style.display = 'none';
    resultStats.textContent = 'You responded to ' + childCorrect + ' out of ' + childSteps + ' parts well!';
    if (childCorrect >= childSteps) {
      resultEmoji.textContent = '🎉';
      resultTitle.textContent = 'Perfect Conversation!';
    } else if (childCorrect >= childSteps / 2) {
      resultEmoji.textContent = '⭐';
      resultTitle.textContent = 'Good Talking!';
    } else {
      resultEmoji.textContent = '💪';
      resultTitle.textContent = 'Keep Practicing!';
    }
    resultDiv.classList.remove('hidden');
  }

  function startListening() {
    if (isListening) return;
    recognition = createRecognition({
      onResult: function (transcript) {
        isListening = false;
        wave.classList.add('hidden');
        micBtn.classList.remove('recording');
        handleChildResponse(transcript);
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
  if (rpStartBtn) rpStartBtn.addEventListener('click', startRoleplay);
  if (playAgain) playAgain.addEventListener('click', function () {
    // Pick next scenario
    if (rpScenario) {
      var next = (parseInt(rpScenario.value) + 1) % ROLEPLAY_SCENARIOS.length;
      rpScenario.value = next;
    }
    startRoleplay();
  });

  populateSelector();
  startRoleplay();
})();
