# NoteWorthy - Modern Notes Management App

A premium, animated notes application built with React, Tailwind CSS, and Framer Motion. 
Focuses on micro-interactions, glassmorphism aesthetics, and smooth transitions.

## Tech Stack

- **React JS (Vite)**: Fast development and optimized build.
- **Tailwind CSS**: Utility-first styling for rapid UI development.
- **Framer Motion**: Powerful animation library for complex layouts and gestures.
- **Lucide React**: Beautiful, consistent iconography.

## Features

- **Micro-interactions**: Hover scales, focus rings, and tactile feedback.
- **Smooth Transitions**: Notes slide in/out; layout adjusts automatically (`AnimatePresence`).
- **Glassmorphism**: Modern, translucent UI components with blur effects.
- **Validation**: Strict form validation with animated error states.
- **Loading State**: Custom geometric animated loader.
- **Empty State**: Polished empty state when no notes exist.

## Project Structure

```
src/
├── components/
│   ├── EmptyState.jsx   # "No notes" placeholder
│   ├── Loader.jsx       # Geometric animation loader
│   ├── NoteForm.jsx     # Input form with validation
│   ├── NoteItem.jsx     # Single note card with delete action
│   └── NoteList.jsx     # AnimatePresence wrapper for notes
├── App.jsx              # Main logic (State, Effects, Layout)
├── main.jsx             # Entry point
└── index.css            # Tailwind directives and global styles
```

## How to Run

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

## Architecture Decisions

- **State Management**: Used pure `useState` and `useEffect` as requested, keeping state at the `App` level (LCU) to share between Form and List.
- **Component Separation**: Strict separation of concerns (Form handles input, List handles rendering, Item handles display).
- **Animations**: `AnimatePresence` handles the mounting/unmounting of notes, while `layout` prop in Framer Motion handles the list reordering smoothly.
