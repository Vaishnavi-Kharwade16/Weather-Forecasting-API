# 🌤️ Weather Forecast App

A responsive weather forecasting web application built using **React** and the **OpenWeather API**. The application allows users to search for any city and view real-time weather information, including temperature, humidity, wind speed, and weather conditions through a clean and user-friendly interface.

---

## Live Demo:
https://weather-forecasting-api-rwn6.vercel.app/

---

## 🚀 Features

- 🌍 Search weather by city name
- 🌡️ Real-time temperature display
- 💧 Humidity information
- 🌬️ Wind speed details
- ☁️ Weather condition with icons
- ⚡ Fast and responsive user interface
- 📱 Mobile-friendly design

---

## 🛠️ Tech Stack

- ⚛️ React
- ⚡ Vite
- 🎨 CSS
- 🌐 OpenWeather API
- 🔀 JavaScript (ES6+)

---

## 📂 Folder Structure

```text
src/
│
├── assets/            // Weather icons & images
├── components/        // Reusable components (if any)
├── App.jsx            // Main application
├── main.jsx           // Entry point
└── index.css          // Styling
```

---

## 🔄 How It Works

1. User enters a city name.
2. The application sends a request to the **OpenWeather API**.
3. Weather data is fetched asynchronously using `fetch()` or `axios`.
4. The response is displayed on the screen with temperature, humidity, wind speed, and weather conditions.
5. Appropriate weather icons are shown based on the current weather.

---

## 💡 Key Features

- Real-time weather updates
- API integration using asynchronous JavaScript
- Responsive UI for desktop and mobile devices
- Error handling for invalid city names
- Clean and simple user interface

---

## 📷 Screenshot


![alt text](image.png)

---

## 🚀 Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/Vaishnavi-Kharwade16/Weather-Forecasting-API.git
```

```bash
cd weather-forecast-app
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root and add:

```env
VITE_WEATHER_API_KEY=your_openweather_api_key
```

---

## 🧠 Key Learnings

- React Functional Components
- React Hooks (`useState`, `useEffect`)
- API Integration
- Asynchronous JavaScript
- Environment Variables in Vite
- Responsive UI Design
- Conditional Rendering

---

## 📌 Future Improvements

- 📍 Detect current location weather
- 🌦️ 5-day weather forecast
- 🌙 Dark mode
- ⏰ Search history
- 🌍 Unit conversion (°C / °F)

---

## 📜 License

This project is licensed under the **MIT License**.

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!

---

<!--
Built a responsive Weather Forecast application using React and OpenWeather API. Implemented real-time weather search with API integration, displaying temperature, humidity, wind speed, and weather conditions through a clean and user-friendly interface.
-->