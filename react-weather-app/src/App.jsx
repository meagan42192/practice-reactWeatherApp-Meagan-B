import { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState("");

  return (
    <div className="app">
      <h1>React Weather App</h1>

      <CityList setSelectedCity={setSelectedCity} />

      {selectedCity && (
        <CityForecast
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
        />
      )}
    </div>
  );
}

export default App;
