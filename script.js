const apiKey = "7fc4c910625fa39ca713b19546ec5e95";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async () => {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);

        if (data.cod == "404") {
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = data.main.temp + " °C";
        document.getElementById("condition").innerText = data.weather[0].main;
        document.getElementById("humidity").innerText =
            "Humidity: " + data.main.humidity + "%";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});