window.onload = () => {

    
    document.getElementById("searchBtn").addEventListener("click", getWeather);

    document.getElementById("city").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            getWeather();
        }
    });

    document.getElementById("city").value = "Delhi";
    getWeather();
};

async function getWeather() {
    try {
        const city = document.getElementById("city").value || "Delhi";

        const response = await fetch(`weather.php?city=${city}`);
        const data = await response.json();

        console.log(data);

        if (data.error) {
            alert(data.error);
            return;
        }

        // Weather Data
        document.getElementById("location").innerText = data.location;
        document.getElementById("temp").innerText = Math.round(data.temp) + "°C";
        document.getElementById("condition").innerText = data.condition;

        // Forecast
        let forecastHTML = "";
        data.forecast.forEach(day => {
            forecastHTML += `
                <div class="card">
                    <h4>${day.day}</h4>
                    <p>${day.temp}°C</p>
                </div>
            `;
        });
        document.getElementById("forecast").innerHTML = forecastHTML;

        // STATUS LOGIC
        let statusText = "";
        let temp = data.temp;
        let condition = data.condition.toLowerCase();

        if (condition.includes("rain") || condition.includes("drizzle")) {
            statusText = "Rainy 🌧️";
        } else if (condition.includes("storm") || condition.includes("thunder")) {
            statusText = "Stormy ⛈️";
        } else if (condition.includes("cloud")) {
            statusText = "Cloudy ☁️";
        } else if (condition.includes("clear")) {
            statusText = "Clear ☀️";
        } else if (condition.includes("haze") || condition.includes("mist") || condition.includes("fog")) {
            statusText = "Hazy 🌫️";
        } else {
            if (temp >= 35) statusText = "Very Hot 🔥";
            else if (temp >= 25) statusText = "Warm ☀️";
            else if (temp >= 15) statusText = "Pleasant 🌤️";
            else if (temp >= 5) statusText = "Cold ❄️";
            else statusText = "Very Cold 🥶";
        }

        const statusDiv = document.getElementById("status");
        statusDiv.innerText = statusText;

        if (statusText.includes("Hot")) {
            statusDiv.style.background = "linear-gradient(to right, #ff512f, #dd2476)";
        } else if (statusText.includes("Rain")) {
            statusDiv.style.background = "linear-gradient(to right, #4facfe, #00f2fe)";
        } else if (statusText.includes("Cold")) {
            statusDiv.style.background = "linear-gradient(to right, #00c6ff, #0072ff)";
        } else {
            statusDiv.style.background = "linear-gradient(to right, #56ab2f, #a8e063)";
        }

    } catch (error) {
        console.error("ERROR:", error);
    }
}