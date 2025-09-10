📰 News Aggregator App

A React-based News Aggregator App that fetches real-time headlines using NewsAPI
. Built with React, Vite, and Bootstrap, the app delivers a clean, responsive interface with smart fallback handling for missing images.

🚀 Features

🔹 Fetches live news from NewsAPI

🔹 Component-based architecture (Navbar, NewsBoard, NewsItem)

🔹 Responsive design powered by Bootstrap

🔹 Fallback image for articles with missing/invalid thumbnails

🔹 Safe rendering of titles and descriptions with string slicing

🔹 Dark-themed UI for better readability

🛠️ Tech Stack

React (Vite) ⚛️
Bootstrap 5 🎨
JavaScript (ES6+)
NewsAPI for live headlines

📂 Project Structure
src/
 ┣ assets/           # Images (default fallback, logos, etc.)
 ┣ Components/
 ┃ ┣ Navbar.jsx
 ┃ ┣ NewsBoard.jsx
 ┃ ┗ NewsItem.jsx
 ┣ App.jsx
 ┣ main.jsx
 ┣ index.css

⚙️ Setup & Installation

Clone this repo:

git clone https://github.com/your-username/news-aggregator-app.git
cd news-aggregator-app


Install dependencies:

npm install


Create a .env file in the root and add your NewsAPI
 key:

VITE_API_KEY=your_api_key_here


Start the development server:

npm run dev

📸 Screenshots

(Add your screenshots here to showcase the UI)

🔮 Future Enhancements

Category-based filtering (Technology, Sports, Health, etc.)

Search functionality 🔍

Infinite scroll / pagination

Light/Dark mode toggle 🌙☀️


📜 License

This project is licensed under the MIT License.
