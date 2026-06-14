# Kerala Immersion 🌴

A deeply atmospheric South-Indian language platform for **Tamil speakers** learning
**Malayalam** and **Kannada**. It prioritises cultural authenticity and the shared
Dravidian roots of these languages over generic gamification — teaching you to *read
the script first*, then build real spoken vocabulary.

> Tamil → Malayalam · Tamil → Kannada

## ✨ Features

- **Two learnable languages** — switch between **Malayalam (മലയാളം)** and **Kannada (ಕನ್ನಡ)** anytime. The whole app (lessons, vocab, quizzes, AI tutor, pronunciation) follows your choice. Your selection is saved on-device.
- **Beginner-first curriculum** — 8 ordered modules that take a true beginner from reading to speaking:
  1. **Read the Script** — alphabet & sounds
  2. **Greetings** — hello, thanks, sorry
  3. **Pronouns & People** — I, you, we, they, this, that
  4. **Numbers** — counting 1–10
  5. **Travel & Directions** — water, where, how much, bus, train, hotel, help, left/right
  6. **Food & Market** — coffee, tea, rice, fish, spicy, taste
  7. **Common Verbs** — come, go, eat, drink, sleep, see, hear
  8. **Nature & Places** — rain, sea, mountain, forest, sun, sky
- **Vocab Immersion** — full-screen cards with the word in native script, transliteration, the Tamil cognate, an example sentence, and an AI etymology explainer.
- **Waveform Studio** — record yourself and get a **real pronunciation score** (Whisper transcription + edit-distance similarity), with the correct locale per language.
- **Thinnai Tutor** — a warm, AI-powered bilingual chat tutor (Groq) that teaches in whichever language you've selected.
- **Dravidian Bridges** — AI-generated cognate cards, a script-evolution comparison, and a "Bridge Master" quiz.
- **Adukkala (Cooking) Mode** — learn action verbs through real Kerala & Karnataka recipes.
- **Journey Map** — a visual progression through the curriculum with streaks and saved progress.

## 🧱 Tech Stack

- **React Native (Expo SDK 54)** + TypeScript
- **React Navigation** (stack + bottom tabs)
- **Firebase Auth** (email/password + Google sign-in)
- **Groq** LLM (`llama-3.3-70b`) for vocab/quiz/tutor + **Whisper** for transcription
- **expo-speech** for text-to-speech (`ml-IN` / `kn-IN`), **expo-av** for recording
- **AsyncStorage** for streaks, progress and language preference

## 🚀 Getting Started

```bash
npm install
cp .env.example .env   # add your Groq API key (https://console.groq.com/keys)
npx expo start
```

### Build a release APK

```bash
npx expo prebuild -p android --clean
cd android && ./gradlew assembleRelease
# → android/app/build/outputs/apk/release/app-release.apk
```

## 📦 Download

A prebuilt Android APK is attached to the latest [GitHub Release](../../releases).

## 🔑 Configuration

Set `EXPO_PUBLIC_GROQ_API_KEY` in your `.env`. It is read at build time and is **not**
committed to source control.

---

Design direction: *"Tropical Brutalism"* — warm, tactile, photo-heavy, with crisp
editorial typography and hard-edged shadows.
