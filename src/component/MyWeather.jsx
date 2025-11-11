import axios from "axios";
import React, { useState } from "react";

function MyWeather() {
  const [city, setCity] = useState("");
  const [tempDisplay, setTemDisplay] = useState([]);
  const [tempinF, setTempinF] = useState([]);
  const [tempinC, setTempinC] = useState([]);
  const [humidity, setHumidity] = useState([]);
  const [weather, setWeather] = useState([{}]);
  const [lat, setLat] = useState(0);
  const [lon, setLon] = useState(0);
  const [unit, setUnit] = useState("metric"); //It means show in F

  const getWeatherData = () => {
    //User has input the city, now we do not have longitude and latitude to
    //get the city weather, so first get the lon and lat from api

    getLatAndLonFromCity();
    getCityWeather();
  };

  const onInputChange = (event) => {
    setCity(event.target.value);
  };

  const getCityWeather = () => {
    let api = `http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=9682a8a9b11f1ed98a77d9ccb8225a09`;

    axios
      .get(api)
      .then((res) => {
        console.log("data fetch succsessfully", res.data);
        console.log(
          "weather data fetch succsessfully",
          res.data.list[0].weather
        );
        //I am Setting the Data Here//

        setTemDisplay(res.data.list[0].main.temp);
        setTempinF(res.data.list[0].main.temp);
        setTempinC(fahrenheitToCelsius(res.data.list[0].main.temp));
        setHumidity(res.data.list[0].main.humidity);
        setWeather(res.data.list[0].weather);
      })
      .catch((error) => {
        console.log("fetch to error city weather  data", error);
      });
  };

  let getLatAndLonFromCity = () => {
    let api_Url = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=9682a8a9b11f1ed98a77d9ccb8225a09`;
    console.log("url is for city", api_Url);
    axios
      .get(api_Url)
      .then((res) => {
        console.log("City data fetch succsessfully", res.data);
        setLat(res);
        setLon(res);
      })
      .catch((error) => {
        console.log("fetch to error data", error);
      });
  };

  const toggleUnit = () => {
    alert(unit);
    if (unit === "metric") {
      setTemDisplay(tempinC);
     
    } else {
      setTemDisplay(tempinF);
    }
    setUnit(unit === "metric" ? "imperial" : "metric");
  };

  const fahrenheitToCelsius = (fahrenheit) => {
    const celsius = ((fahrenheit - 32) * 5) / 9;
    return celsius;
  };

  return (
    <div className="weather-box">
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={onInputChange}
      />

      <button type="submit" onClick={getWeatherData}>
        Search
      </button>

      <div style={{ marginTop: "20px" }}>
        <h2>{weather.name}</h2>
        <p>
          Temprature: {tempDisplay}°{unit === "metric" ? "F" : "C"}
        </p>
        <p>Humidity: {humidity}%</p>
      <p>Weather condition:  {weather[0] !==null? weather[0].description :"" }</p>

        <button onClick={toggleUnit}>
          Switch to {unit === "metric" ? "Celsius" : "Fahrenheit"}
        </button>
      </div>
    </div>
  );
}
export default MyWeather;
