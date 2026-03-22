# Assignment 3 — React + TypeScript Mini Applications

**Weeks:** 6–7 (Feb 9 – Feb 20, 2026)  
**Mentor:** Techon Dater Systems Pvt. Ltd.  
**Stack:** React 18, TypeScript, Bootstrap 5, Vite

## Overview

Four self-contained mini web applications built with **React 18** and **TypeScript**. Each app demonstrates a core React concept: controlled components, `localStorage` persistence, API integration with proper TypeScript interfaces, and stateful pagination/modals.

## Apps Included

### 1. 🎨 Color Picker
- Color selection via `<input type="color">`
- Real-time display of HEX and RGB values (computed on every change)
- "Save to Favorites" button — favorites persisted in `localStorage`
- Saved palette grid with click-to-restore functionality

### 2. 🔐 Login & Profile Page
- Controlled form inputs with TypeScript interfaces for form state
- Client-side validation: required fields, email format regex, password min-length
- React Router v6 navigation from Login → Profile page
- Profile page displays submitted user info and a logout button (navigates back)

### 3. 📖 Quote Generator
- Fetches random quotes from the [quotable.io](https://api.quotable.io) public API
- TypeScript interface: `{ _id: string; content: string; author: string }`
- `useEffect` with loading + error states
- "Tweet This Quote" button opens a pre-filled Twitter intent URL
- "New Quote" button triggers a fresh API call

### 4. 🖼️ Image Gallery
- Integrates with [Unsplash API](https://unsplash.com/developers) for image search
- Searchable grid: user types a query, hits Enter → fetches results
- Pagination: "Load More" appends next page of results to the existing grid
- Modal lightbox: clicking any image opens a full-screen overlay with author credit
- Loading spinner and error message states handled with conditional rendering

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| TypeScript | Type safety and interfaces |
| Vite | Build tool + dev server |
| Bootstrap 5 | Styling and layout |
| React Router v6 | Client-side routing (Login → Profile) |
| Fetch API | HTTP requests to quotable.io and Unsplash |
| localStorage | Saving color favorites |

## How to Run

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Folder Structure

```
task_3/
├── src/
│   ├── components/
│   │   ├── ColorPicker.tsx
│   │   ├── LoginForm.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── QuoteGenerator.tsx
│   │   └── ImageGallery.tsx
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── package.json
```

## Key Learnings

- **TypeScript with React**: Typing `useState`, `useEffect`, and prop interfaces eliminates an entire class of runtime bugs
- **Controlled Components**: Every form input's value is driven by state — this makes validation much cleaner
- **useEffect cleanup**: API calls inside `useEffect` need cleanup to avoid state updates on unmounted components
- **localStorage**: Simple key-value persistence is fine for small data; learned JSON.stringify/parse pattern
