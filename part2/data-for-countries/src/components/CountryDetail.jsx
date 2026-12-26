const CountryDetail = ({ country }) => {
    const languages = country.languages ? Object.values(country.languages) : []
    const capital = Array.isArray(country.capital)
        ? country.capital.join(', ')
        : country.capital || 'N/A'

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
        </div>
    )
}

export default CountryDetail