import axios from "axios";

const apiKey = import.meta.env.VITE_WEATHER_KEY

const getByCoords = (lat, lon) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    return axios.get(url).then((response) => response.data)
}

const getIconUrl = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}

export default { getByCoords, getIconUrl }