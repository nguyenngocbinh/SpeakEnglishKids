# 🎤 SpeakEnglish Kids

An interactive website for children (ages 7–10) to practice **speaking English** with fun voice-based activities. Uses the Web Speech API for both text-to-speech and speech recognition.

> **Companion project** to [FunEnglish Kids (PlayAndLearnEnglish)](../PlayAndLearnEnglish) which focuses on reading, writing, and listening.

## Features

### 🎤 Picture Speak
See an emoji/image and say the English word aloud. The system recognizes your pronunciation and checks if it's correct. Choose from 8 categories (animals, fruits, colors, school, food, body, vehicles, weather).

### 🗣️ Repeat After Me
Listen to a sentence, then repeat it. The system compares your pronunciation word-by-word and shows an accuracy percentage. Three difficulty levels.

### 💬 Quick Q&A
The system asks you a question (e.g., "What color is the sky?"). Answer by speaking! Tests quick thinking and speaking reflexes.

### ⏱️ Speed Challenge
Say as many words as possible within the time limit (30/45/60 seconds). The microphone stays on continuously – just keep talking!

### 🎭 Roleplay
Practice real-life conversations! 6 scenarios: restaurant, meeting a friend, pet shop, doctor, shopping for clothes, asking for directions. The system plays one role, you respond naturally.

### 📖 Read Aloud
Read passages of text out loud. The system scores your accuracy with word-by-word highlighting (correct words in green, missed words in red). Three levels from single sentences to short paragraphs.

## Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript** – No frameworks, no build step
- **Web Speech API** – `SpeechRecognition` for voice input, `SpeechSynthesis` for text-to-speech
- **Responsive Design** – Works on desktop, tablet, and mobile
- **Kid-friendly UI** – Colorful gradients, emoji, animated backgrounds

## Browser Support

Speech Recognition requires:
- **Google Chrome** (recommended)
- **Microsoft Edge**
- Safari (partial support)

> Firefox does not support the Web Speech Recognition API.

## Getting Started

Open `index.html` in Google Chrome – no build step or server required.

## Project Structure

```
SpeakEnglishKids/
├── index.html           # Main page
├── css/
│   └── style.css        # All styles & animations
├── js/
│   ├── data.js          # Content data (words, sentences, Q&A, scenarios)
│   ├── main.js          # Navigation, Speech API utilities
│   ├── picture-speak.js # 🎤 Picture Speak game
│   ├── repeat.js        # 🗣️ Repeat After Me game
│   ├── qa.js            # 💬 Quick Q&A game
│   ├── speed.js         # ⏱️ Speed Challenge game
│   ├── roleplay.js      # 🎭 Roleplay game
│   └── read-aloud.js    # 📖 Read Aloud game
└── README.md
```

## Content Summary

| Category        | Items |
|----------------|-------|
| Picture Words   | 70+   |
| Repeat Sentences| 45    |
| Q&A Questions   | 35+   |
| Speed Words     | 40    |
| Roleplay Scenes | 6     |
| Read Aloud Texts| 24    |

## License

MIT
