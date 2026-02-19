import "./hourly-forecast.css";

const HourlyForecast = ({ data, isCelsius, convertTemp }) => {
    const next24Hours = data.list.slice(0, 8); // 8 items * 3 hours = 24 hours

    const formatTime = (date) => {
        const d = new Date(date * 1000);
        return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    };

    return (
        <div className="hourly-forecast">
            <h3 className="forecast-title">24-Hour Forecast</h3>
            <div className="hourly-container">
                {next24Hours.map((item, index) => (
                    <div key={index} className="hourly-item">
                        <div className="hourly-time">{formatTime(item.dt)}</div>
                        <img
                            alt="weather-icon"
                            className="hourly-icon"
                            src={`icons/${item.weather[0].icon}.png`}
                        />
                        <div className="hourly-temp">
                            {convertTemp(item.main.temp, isCelsius)}°{isCelsius ? 'C' : 'F'}
                        </div>
                        <div className="hourly-description">{item.weather[0].description}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HourlyForecast;
