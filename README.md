# 🌤️ Weather App

A simple and responsive Weather App built with **HTML, CSS, and JavaScript** that fetches real-time weather information using the **WeatherAPI.com** API.

Users can search for any city around the world and instantly view its current weather conditions.

---

## 🚀 Features

- 🔍 Search weather by city name
- 🌡️ Current temperature (°C)
- 💧 Humidity percentage
- ☁️ Weather condition description
- 🌤️ Dynamic weather icons
- 🎨 Responsive UI with gradient weather card
- ⚡ Real-time data fetched from WeatherAPI

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- WeatherAPI.com

---

## 📷 Screenshots

### Cairo

![Cairo](Screenshot%202026-07-08%20063555.png)

---

### Miami

![Miami](Screenshot%202026-07-08%20063609.png)

---

### Alexandria

![Alexandria](Screenshot%202026-07-08%20063624.png)

---

## 📂 Project Structure

```
Weather-App/
│
├── index.html
├── style.css
├── main.js
├── README.md
└── screenshots/
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone 
```

### 2. Navigate to the project

```bash
cd weather-app
```

### 3. Get a free API key

Create a free account at:

https://www.weatherapi.com/

Copy your API key.

---

### 4. Add your API key

Inside `main.js` replace:

```javascript
const apiKey = "YOUR_API_KEY";
```

with

```javascript
const apiKey = "YOUR_REAL_API_KEY";
```

---

### 5. Run the project

Simply open `index.html` in your browser.

Or use **Live Server** in Visual Studio Code.

---

## 📡 API Example

```
https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=Cairo
```

---

## 📋 Example Response

```json
{
  "location": {
    "name": "Cairo",
    "country": "Egypt"
  },
  "current": {
    "temp_c": 24.4,
    "humidity": 61,
    "condition": {
      "text": "Sunny"
    }
  }
}
```

---

## 🎯 Future Improvements

- 🌍 Search by current location
- 🌙 Dark / Light mode
- 📅 7-day weather forecast
- 🌬️ Wind speed
- 🌅 Sunrise & Sunset
- 🌧️ Chance of rain
- 🌡️ Toggle between Celsius and Fahrenheit
- ❤️ Save favorite cities

---

## 👨‍💻 Author

**Mostafa Nagy**


