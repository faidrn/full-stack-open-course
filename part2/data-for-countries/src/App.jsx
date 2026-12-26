import { useEffect, useState } from 'react'
import countryService from './services/countries'
import CountryList from './components/CountryList'


function App() {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    countryService
      .getAll()
      .then(data => {
        setCountries(data)
      })
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelectedCountry(null)
  }

  const normalizedQuery = query.trim().toLowerCase()

  const matchingCountries = normalizedQuery
    ? countries.filter((country) => 
          country.name.common.toLowerCase().includes(normalizedQuery)
      )
    : []


  return ( 
    <div>
      <div>
        find countries{' '}
        <input value={query} onChange={handleQueryChange} />
      </div>

      <CountryList 
        countries={matchingCountries} 
        query={query} 
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry} 
      />
    </div>
  )
}

export default App
