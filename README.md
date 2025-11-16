# 📊 Mini Dashboard – React Project
A simple and fully responsive mini dashboard built using **React**, **CSS Flexbox**, and **CSS Grid**. The dashboard includes a sidebar, header with dark mode toggle, statistic cards, a chart placeholder, and a static table. All components are custom-built without using any UI libraries.

## 📁 Project Structure
mini-dashboard/
├─ src/
│ ├─ assets/
│ │ └─ images.png # Avatar image
│ ├─ components/
│ │ ├─ Sidebar.jsx
│ │ ├─ Header.jsx
│ │ ├─ StatCard.jsx
│ │ ├─ ChartPlaceholder.jsx
│ │ └─ DataTable.jsx
│ ├─ App.jsx
│ ├─ main.jsx
│ └─ index.css
├─ package.json
└─ vite.config.js

## ✨ Features
- **Fully Responsive Layout**
  - Sidebar collapses on mobile
  - Statistic cards change layout (3 columns → 1 column)
  - Smooth behavior on all screen sizes
- **Dashboard Sections**
  - Sidebar with links
  - Header with title, avatar, and dark mode button
  - 3 statistic cards (static data)
  - Chart placeholder box
  - Static data table with 5 rows
- **Dark Mode Support**
  - Saves user preference in localStorage

## 🛠 Technologies Used
- React + Vite  
- JavaScript  
- CSS (Flexbox & Grid)  
- No external UI libraries (no Bootstrap, Tailwind, Material UI)

## 🚀 Getting Started
###  1️⃣ Open the folder
cd mini-dashboard
2️⃣ Install dependencies
npm install
3️⃣ Run the project
npm run dev
