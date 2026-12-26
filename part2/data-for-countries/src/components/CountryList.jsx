import CountryDetail from "./CountryDetail"


const CountryList = ({ 
    countries, 
    query, 
    selectedCountry,
    onSelectCountry 
}) => {
    if (!query.trim()) return null

    if (countries.length > 10) {
        return <p>Too many matches, specify another filter</p>
    }

    if (countries.length > 1){
        if (selectedCountry) {
            return (
                <div>
                    <button onClick={() => onSelectCountry(null)}>back to list</button>
                    <CountryDetail country={selectedCountry} />
                </div>
            )    
        }

        return (
        <ul>
            {countries.map((country) => {
                const id = country.cca3 || country.name.common
                return (
                    <li key={id}>
                    {country.name.common}{' '}
                    <button onClick={() => onSelectCountry(country)}>show</button>
                    </li>
                )
            })}
        </ul>
        )
    }

    if (countries.length === 1) {
        return <CountryDetail country={countries[0]} />
    }

    return (
        <p>No matches found</p>
    )
}

export default CountryList