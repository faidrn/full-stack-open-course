import { useEffect, useState } from "react"
import weatherService from '../services/weather'


const CountryDetail = ({ country }) => {
    const [weather, setWeather] = useState(null)

    const languages = country.languages ? Object.values(country.languages) : []
    const capital = Array.isArray(country.capital)
        ? country.capital.join(', ')
        : country.capital || 'N/A'

    useEffect(() => {
        const coords = country.capitalInfo?.latlng || country.latlng

        if (!coords || coords.length < 2) {
            setWeather(null)
            return
        }

        const [lat, lon] = coords
        setWeather(null)

        weatherService
            .getByCoords(lat, lon)
            .then((data) => {
                setWeather(data)
            })
            .catch(() => {
                setWeather(null)
            })
    }, [country])

    const iconCode = weather?.weather?.[0]?.icon
    const iconAlt = weather?.weather?.[0]?.description || 'Weather icon'


    return (
        <div>
            <h2>{country.name.common}</h2>
            <p>capital {capital}</p>
            <p>area {country.area}</p>

            <h3>languages:</h3>
            <ul>
                {languages.map((language) => (
                    <li key={language}>{language}</li>
                ))}
            </ul>

            <img 
                src={country.flags.png || country.flags.svg} 
                alt={country.flags.alt || `Flag of ${country.name.common}`}
                width="150"
            />

            <h3>Weather in {capital}</h3>
            {weather ? (
                <div>
                    <p>temperature {weather.main.temp} Celsius</p>
                    {iconCode && (
                        <img 
                            src={weatherService.getIconUrl(iconCode)}
                            alt={iconAlt}                        
                        />
                    )}
                    <p>wind {weather.wind.speed} m/s</p>
                </div>
            ) : (
                <p>Loading weather...</p>
            )}
        </div>
    )
}

export default CountryDetail