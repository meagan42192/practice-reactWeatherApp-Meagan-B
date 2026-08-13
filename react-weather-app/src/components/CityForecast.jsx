import { useEffect, useRef, useState } from "react";
import weatherData from "../data/weatherData";

function CityForecast({ selectedCity, setSelectedCity }) {
  const [forecast, setForecast] = useState(null);

  const detailsRef = useRef(null);

  useEffect(() => {
    setForecast(null);

    const timer = setTimeout(() => {
      const cityForecast = weatherData[selectedCity];

      if (cityForecast) {
        setForecast(cityForecast);
      } else {
        setForecast("invalid");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedCity]);

  const handleViewDetails = () => {
    detailsRef.current.scrollIntoView({
      behavior: "smooth",
    });
  };

  if (!forecast) {
    return <p>Loading forecast...</p>;
  }

  if (forecast === "invalid") {
    return <p>Weather data is not available for this city.</p>;
  }

  return (
    <div className="forecast">
      <h2>{selectedCity} Forecast</h2>

      <h3>{forecast.summary}</h3>

      <button onClick={handleViewDetails}>
        View Details
      </button>

      <div ref={detailsRef} className="weather-details">
        <h3>Weather Details</h3>

        <p>{forecast.details}</p>

        <button onClick={() => setSelectedCity("")}>
          Back to Cities
        </button>
      </div>
    </div>
  );
}

export default CityForecast;