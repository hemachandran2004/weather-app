import './App.css';
import { useState, useEffect } from "react";
import Search from './components/search/search';
import CurrentWeather from './components/current-weather/current-weather'
import HourlyForecast from './components/hourly-forecast/hourly-forecast';
import Favorites from './components/favorites/favorites';
import {WEATHER_API_URL, WEATHER_API_KEY} from './api';

function App() {
const [currentWeather, setCurrentWeather] =useState(null);
const [forecast, setForecast] =useState(null);
const [isCelsius, setIsCelsius] = useState(true);
const [favorites, setFavorites] = useState([]);
const [showFavorites, setShowFavorites] = useState(false);

useEffect(() => {
  const savedUnit = localStorage.getItem('tempUnit');
  if (savedUnit !== null) {
    setIsCelsius(savedUnit === 'celsius');
  }
}, []);

useEffect(() => {
  localStorage.setItem('tempUnit', isCelsius ? 'celsius' : 'fahrenheit');
}, [isCelsius]);

useEffect(() => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const currentWeatherFetch = fetch(
          `${WEATHER_API_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}`
        );
        const forecastFetch = fetch(
          `${WEATHER_API_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}`
        );

        Promise.all([currentWeatherFetch, forecastFetch])
          .then(async (response) => {
            const weatherResponse = await response[0].json();
            const forecastResponse = await response[1].json();

            setCurrentWeather({ city: `${weatherResponse.name}, ${weatherResponse.sys.country}`, ...weatherResponse });
            setForecast({ city: `${weatherResponse.name}, ${weatherResponse.sys.country}`, ...forecastResponse });
          })
          .catch((err) => console.log('Geolocation weather fetch error:', err));
      },
      (error) => {
        console.log('Geolocation permission denied or unavailable');
      }
    );
  }
}, []);

useEffect(() => {
  const savedFavorites = localStorage.getItem('favorites');
  if (savedFavorites) {
    setFavorites(JSON.parse(savedFavorites));
  }
}, []);

useEffect(() => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}, [favorites]);

const convertTemp = (celsius, useCelsius) => {
  if (useCelsius) return Math.round(celsius);
  return Math.round((celsius * 9/5) + 32);
}

const toggleFavorite = () => {
  if (!currentWeather) return;

  const isFavorited = favorites.some(fav => fav.city === currentWeather.city);

  if (isFavorited) {
    setFavorites(favorites.filter(fav => fav.city !== currentWeather.city));
  } else {
    setFavorites([...favorites, {
      city: currentWeather.city,
      lat: currentWeather.coord.lat,
      lon: currentWeather.coord.lon,
      temp: convertTemp(currentWeather.main.temp, isCelsius)
    }]);
  }
}

const isFavorite = currentWeather ? favorites.some(fav => fav.city === currentWeather.city) : false;

const handleSelectFavorite = (favorite) => {
  const favWeatherFetch = fetch(`${WEATHER_API_URL}/weather?lat=${favorite.lat}&lon=${favorite.lon}&appid=${WEATHER_API_KEY}`);
  const favForecastFetch = fetch(`${WEATHER_API_URL}/forecast?lat=${favorite.lat}&lon=${favorite.lon}&appid=${WEATHER_API_KEY}`);

  Promise.all([favWeatherFetch, favForecastFetch])
    .then(async (response) => {
      const weatherResponse = await response[0].json();
      const forecastResponse = await response[1].json();

      setCurrentWeather({ city: favorite.city, ...weatherResponse });
      setForecast({ city: favorite.city, ...forecastResponse });
      setShowFavorites(false);
    })
    .catch((err) => console.log('Error fetching favorite weather:', err));
}

const handleRemoveFavorite = (index) => {
  setFavorites(favorites.filter((_, i) => i !== index));
}

  const handleOnSearchChange=(searchData) => {
    const[lat, lon]=searchData.value.split(" ");

    const currentWeatherFetch=fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`);
    const forecastFetch=fetch(`${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`);

    Promise.all([currentWeatherFetch, forecastFetch])
    .then(async (response)=> {
      const weatherResponse=await response[0].json();
      const forecastResponse=await response[1].json();

      setCurrentWeather({ city: searchData.label , ...weatherResponse});
      setForecast({ city: searchData.label , ...forecastResponse});

    })
    .catch((err) => console.log(err));
  }

  console.log(currentWeather);
  console.log(forecast);

  return (
    <div className="container">
      <button className="temp-toggle" onClick={() => setIsCelsius(!isCelsius)}>
        {isCelsius ? '°F' : '°C'}
      </button>
      <button
        className="toggle-favorites-btn"
        onClick={() => setShowFavorites(!showFavorites)}
        title="Toggle favorites"
      >
        ♡
      </button>
      <Favorites
        favorites={favorites}
        onSelectFavorite={handleSelectFavorite}
        onRemoveFavorite={handleRemoveFavorite}
        isOpen={showFavorites}
      />
      <Search onSearchChange={handleOnSearchChange}/>
      {currentWeather && (
        <CurrentWeather
          data={currentWeather}
          isCelsius={isCelsius}
          convertTemp={convertTemp}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      )}
      {forecast && <HourlyForecast data={forecast} isCelsius={isCelsius} convertTemp={convertTemp}/>}
    </div>
  );
}

export default App;
