import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);

  return (
    <div>
      <SearchBox setWeatherInfo={setWeatherInfo} />
      {weatherInfo && <InfoBox info={weatherInfo} />}
    </div>
  );
}