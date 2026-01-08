# NoteWorthy

## Project Overview
NoteWorthy is a "Portfolio Grade" React application designed to showcase advanced frontend capabilities. It features a stunning "Dark Mode Glassmorphism" aesthetic backed by a **3D interactive background** and **Voice-to-Text dictation**. Users can create, organize, and filter rich-text notes with seamless hero transitions and performant animations.

## How to Run

**Prerequisites:** Node.js (v16+ recommended).

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Component Breakdown

- **`App.jsx`**: The main container. Orchestrates the application layout, manages global state, renders the `Background3D`, and handles the filter bar UI logic.
- **`Background3D.jsx`**: Renders the immersive 3D scene using `@react-three/fiber`. Features neon geometric shapes floating in a void, responding to time-based animations without blocking the main thread.
- **`RichNoteForm.jsx`**: A complex input component. Features a custom **WYSIWYG** editor (using `contentEditable`), a **Voice Dictation** integration (pulsing mic interaction), and a category selection system (neon pills).
- **`NoteList.jsx`**: A presentation layout component. implements a masonry-style grid layout and wraps children in `AnimatePresence` to handle entry/exit animations smoothly.
- **`NoteCard.jsx`**: Displays individual notes. Uses Framer Motion's `layoutId` to enable seamless "Hero" transitions when expanding a note. Includes the category badge and renders safe HTML content.
- **`NoteExpandView.jsx`**: A full-screen modal view. mirrors the `NoteCard`'s structure to complete the morphing transition, providing a focused reading experience for long-form content.
- **`useSpeechToText.js`**: Custom hook encapsulating the native `window.SpeechRecognition` API, managing listening states and error handling for the dictation feature.

## State Explanation

State is centralized in **`App.jsx`** to ensure a "Single Source of Truth," following the Lifted State Up pattern.
- **`notes`**: An array of note objects.
- **`filter`**: Controls which category of notes is currently visible.
- **`selectedNote`**: Manages the active note for the expanded modal view.
**Data Flow (One-Way)**: `App` passes data down via props (`notes` -> `NoteList` -> `NoteCard`) and passes handler functions down (`onAddNote` -> `RichNoteForm`, `onDelete` -> `NoteCard`) to allow child components to communicate changes back up.

## Assumptions & Limitations

- **Browser Support**: The Voice Dictation feature relies on the native Web Speech API, which has varying support across browsers (best experienced in Chrome/Edge).
- **Data Persistence**: As per requirements, there is no backend database. Data is stored in local component state and will reset on page refresh.
- **Three.js Optimization**: The 3D background is explicitly configured with `pointer-events-none` and optimized geometry to ensure it does not interfere with the rich text editor's input performance.
- **Mobile Layout**: While responsive, the 3D background and complex glass effects are optimized for desktop/tablet performance.
