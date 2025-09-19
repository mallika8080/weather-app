const apiKey = "f9f3fc8f3b3b57ac9aa990ee3f7c150a";
const btn = document.querySelector(".btn");
const input = document.querySelector("#city-input");

// Button click
btn.addEventListener("click", () => {
  const city = input.value.trim();
  if (city !== "") {
    getTemp(city);
    input.value = "";
  }
});

// Press Enter
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    btn.click();
  }
});

async function getTemp(city) {
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(URL);
    let data = await response.json();

    if (response.ok) {
      updateWeather(data);
    } else {
      alert("City not found! Please try again.");
    }
  } catch (error) {
    alert("Error fetching weather data. Check your connection.");
    console.error(error);
  }
}

function updateWeather(data) {
  const tempEl = document.querySelector("#temp");
  const temp = Math.round(data.main.temp);

  tempEl.innerHTML = `${temp}<sup>o</sup>C`;
  document.querySelector("#city").innerText = data.name;
  document.getElementById("humidity-percent").innerText = data.main.humidity + " %";
  document.getElementById("wind-value").innerText = Math.round(data.wind.speed * 3.6) + " Km/h";

  // Change background color based on temperature
  if (temp > 30) {
    document.body.style.background = "orange";   // hot
  } else if (temp > 20) {
    document.body.style.background = "yellow";   // warm
  } else if (temp > 10) {
    document.body.style.background = "lightblue"; // cool
  } else {
    document.body.style.background = "blue";     // cold
  }

  // Update weather icon
  changeIcon(data);
}

function changeIcon(data) {
  let icon = document.querySelector("#weather-icon");
  const weather = data.weather[0].main.toLowerCase();

  switch(weather) {
    case "clear":
      icon.src = "./images/clear.png";
      break;
    case "clouds":
      icon.src = "./images/clouds.png";
      break;
    case "rain":
      icon.src = "./images/rain.png";
      break;
    case "drizzle":
      icon.src = "./images/drizzle.png";
      break;
    case "snow":
      icon.src = "./images/snow.png";
      break;
    case "mist":
    case "haze":
    case "fog":
      icon.src = "./images/mist.png";
      break;
    default:
      icon.src = "./images/clear.png";
  }
}
