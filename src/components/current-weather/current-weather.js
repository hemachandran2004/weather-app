import "./current-weather.css"

const CurrentWeather = ({ data, isCelsius, convertTemp, isFavorite, onToggleFavorite }) => {
    const temp = convertTemp ? convertTemp(data.main.temp, isCelsius) : Math.round(data.main.temp);
    const feelsLike = convertTemp ? convertTemp(data.main.feels_like, isCelsius) : Math.round(data.main.feels_like);
    const tempUnit = isCelsius ? "°C" : "°F";

    return (
        <div className="weather">
            <div className="top">
                <div>
                    <div className="city-header">
                        <p className="city">{data.city}</p>
                        <button
                            className={`heart-btn ${isFavorite ? 'active' : ''}`}
                            onClick={onToggleFavorite}
                            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                        >
                            {isFavorite ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <p className="weather-description">{data.weather[0].description}</p>
                </div>
                <img alt="weather" className="weather-icon" src={`icons/${data.weather[0].icon}.png`} />
            </div>
            <div className="bottom">
                <p className="temperature">{temp}{tempUnit}</p>
                <div className="details">
                    <div className="parameter-row">
                        <span className="parameter-label">Details</span>
                    </div>
                    <div className="parameter-row">
                        <span className="parameter-label">Feels like</span>
                        <span className="parameter-value">{feelsLike}{tempUnit}</span>
                    </div>
                    <div className="parameter-row">
                        <span className="parameter-label">Wind</span>
                        <span className="parameter-value">{data.wind.speed} m/s</span>
                    </div>
                    <div className="parameter-row">
                        <span className="parameter-label">Humidity</span>
                        <span className="parameter-value">{data.main.humidity}%</span>
                    </div>
                    <div className="parameter-row">
                        <span className="parameter-label">Pressure</span>
                        <span className="parameter-value">{data.main.pressure} hPa</span>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default CurrentWeather;