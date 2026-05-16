# City Tours Redux 🏙️

City Tours Redux is a small React application that shows a list of city tours with details like price, rating, category and available dates. Users can remove tours from the list and see the current active tour count in the navbar.

## ✨ Features

- Render a set of tour cards from local tour data
- Remove tour cards with a close button
- Display active tour count in the navbar
- Support category-based tour filtering as an easy extension
- Uses Tailwind CSS for styling and React Icons for UI icons

## 🧠 Technologies Used

- React 19
- Vite
- Tailwind CSS
- React Icons
- ESLint

## 🚀 Getting Started

### Requirements

- Node.js 18+ or 20+
- npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open the local URL shown in the terminal to view the app in the browser.

### Build for Production

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 📁 Project Structure

- `src/main.jsx` — entry point and React Router setup
- `src/App.jsx` — main app component, state management and data flow
- `src/components/navbar/navbar.jsx` — navigation bar and active tour count
- `src/components/tourList/tourList.jsx` — component that renders the tour cards
- `src/components/tour/tour.jsx` — individual tour card component
- `src/components/detail/` — components for tour details
- `src/utils/tourData.js` — initial tour data
- `src/index.css` — global styles
- `vite.config.js` — Vite configuration

## 💡 Suggested Improvements

- Add selected category state in `App.jsx` for category filtering
- Use React Context or Redux for global state management if the app grows
- Expand existing React Router routes for more pages or nested details
- Add more tour data plus search/sort features

## 🎬 Demo

![City Tours Demo](cityTours.gif)