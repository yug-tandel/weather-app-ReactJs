import "./WeatherApp.css";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Navsari",
    feelsLike: 26.29,
    temp: 26.29,
    tempMin: 26.29,
    tempMax: 26.29,
    humidity: 89,
    weather: "broken clouds"
  });

  function updateInfo (result){
    setWeatherInfo(result);
  }

  return (
    <div className="WeatherApp">
      <h1>Weather APP by YUG</h1>
      <SearchBox updateInfo={updateInfo}/>
      <InfoBox  info={weatherInfo}/>
    </div>
  );
}
