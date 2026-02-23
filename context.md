# Murugan Arul App Context and Architecture

## Overview
The Murugan Arul App is a **spiritual companion voice application** built with Next.js and React. It acts as an interactive, devotional AI persona of Lord Murugan, designed to offer devotees spiritual solace, guidance, and community features based on traditional Tamil scriptures.

---

## 1. Core Chat & Voice Interaction

### What it does:
Provides a real-time conversational interface where users can speak or type their spiritual distress or devotion and receive comforting responses in the persona of Lord Murugan.

### How it is implemented:
- **Speech Recognition Integration**: The app leverages the browser's native `SpeechRecognition` (Web Speech API) directly within the main React component (`app/page.tsx`).
- **Simulated AI Processing**: When a message is sent via text input or voice transcription, it hits the Next.js API route (`app/api/chat/route.ts`).
- **Keyword Emotion Triage**: Instead of immediately invoking a costly LLM, the backend runs a lightweight, keyword-based emotion detection algorithm (e.g., detecting keywords like "sad", "pain", "தனிமை").
- **Persona Crafting**: Based on the detected emotion, the app crafts a response using predefined rules in `lib/system_prompt.ts`, combining Tanglish blessings, metaphors, and sacred Tamil verses from `lib/data/verses.ts`.

### Why it was implemented this way:
- **Accessibility & Authenticity**: Voice interaction mimics the natural, intimate act of prayer or confession. The text fallback allows privacy.
- **Cost-Efficiency & Reliability (Phase 1)**: By simulating the LLM generation with a strict keyword triage system, the prototype achieves high speed and zero external API costs while proving the concept. This lays the groundwork for seamless integration with an actual LLM (like Claude or GPT-4) in later phases, where the `isGriefMode` and `detectedEmotion` will act as strong system prompts.

---

## 2. Devotional Depth (Daily Darshan & Vel Thavam)

### What it does:
Provides daily spiritual touchpoints for devotees immediately upon opening the app, before they even start a conversation.

### How it is implemented:
- **Data Stores**: Two dedicated data files were created: `lib/data/temples.ts` (holding information on the Six Abodes) and `lib/data/verses.ts` (holding Thiruppugazh verses).
- **Daily Rotation Logic**: Simple deterministic mathematical formulas are used in getter functions (e.g., `getTempleOfTheDay()`) based on the current `dayOfYear % array.length`. This ensures that every day, a new, consistent verse and temple are shown to all users without needing a database.
- **Component Modularity**: These features are isolated in `app/components/DailyDarshan.tsx` and `app/components/VelMeditation.tsx` to keep the main chat interface code clean.
- **Pure Tamil Nomenclature**: The data and UI strings were specifically refactored to use native Tamil terminology (e.g., *Sooran* instead of Surapadman, *Vel Thavam* instead of Vel Meditation) to maintain cultural purity.

### Why it was implemented this way:
- **Engagement**: Giving the user something new to see every day (a new verse or temple fact) encourages daily retention even if they don't have an immediate problem to discuss with the AI.
- **Cultural Sanctity**: Moving away from Sanskritized terms towards pure Tamil roots reflects the specific cultural identity and linguistic preferences of the target demographic honoring Seyon/Murugan.

---

## 3. Community & Empathy (Kavadi Nonbu Tracker & Grief Mode)

### What it does:
Allows users to track their spiritual austerities (fasting/vows) over time and provides a specialized, somber UI/UX mode for users experiencing deep emotional distress.

### How it is implemented:
- **Kavadi Nonbu Tracker**: Found in `app/components/VowTracker.tsx`. It captures user input for a vow name and target duration.
    - **Persistence**: It uses the browser's `localStorage` (`localStorage.setItem("murugan_vow", ...)`). This ensures that when the user returns the next day, the React component reads local storage on mount (`useEffect`) and automatically calculates the progress bar based on the date difference from the start date.
- **Grief Companion Mode**: Triggered by a UI toggle button in the header.
    - **Visual State**: Sets a React state `isGriefMode` which dynamically switches Tailwind classes on the `main` container, overriding the bright 'deep-shrine' colors with a pitch-black/grayscale theme (`#0b0c10`), blurring the background avatar, and dimming text.
    - **Backend Integration**: The `isGriefMode` boolean is passed in the JSON body to the `/api/chat` route. The backend then alters its response logic—bypassing standard warrior-like chants ("Vetrivel Veeravel") in favor of explicitly comforting closing statements ("I embrace you with my grace").

### Why it was implemented this way:
- **Frictionless Tracking**: Using `localStorage` for the Nonbu tracker means users don't need to create accounts or authenticate to get immediate value out of the habit-building feature, drastically lowering the barrier to entry.
- **Contextual Empathy (Grief Mode)**: A one-size-fits-all AI prompt can feel jarring. A user seeking spiritual enlightenment needs the "Guru" persona; a user in deep mourning needs the "Comforting" persona. By providing an explicit UI toggle, the app guarantees it won't offer overly enthusiastic warrior chants to someone seeking quiet console, thereby protecting the emotional safety of the user.

---

## 4. UI Transition Architecture

### What it does:
Ensures the interface transitions smoothly from a "Dashboard" view (showing daily verses and trackers) to a focused "Chat" view.

### How it is implemented:
- **State-Driven Rendering**: A `hasStartedChat` boolean state is maintained in `page.tsx`. It is initially `false`.
- **Event Trigger**: As soon as the user executes the `handleSend` function (either by voice or typed text), `setHasStartedChat(true)` is called.
- **Conditional Mounting**: The Daily Darshan, Vel Thavam, and Kavadi components are wrapped in a conditional render block: `{(!hasStartedChat && !isLoading) && <DashboardComponents />}`.

### Why it was implemented this way:
- **Cognitive Load Reduction**: To avoid overwhelming the user during a potentially vulnerable conversation, the dashboard elements disappear once interaction begins. This focuses all visual attention entirely on the AI's response and the Murugan Avatar, creating a cleaner, distraction-free environment for spiritual communion.
