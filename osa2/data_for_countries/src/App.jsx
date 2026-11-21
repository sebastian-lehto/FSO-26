import { useState, useEffect } from 'react'
import countriesService from './services/countries'
import Filter from './components/Filter'
import Country from './components/Country'
import Matches from './components/Matches'

function App() {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')


  const filteredCountries = countries.filter(country =>
    country.name.common.toLowerCase().includes(filter.toLowerCase())
  )

  const countriesToShow = filteredCountries.length > 10
    ? []
    : filteredCountries
  
  useEffect(() => {
    countriesService.getAll().then(data => {
      setCountries(data)
    })
  }, [])

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  return (
    <div>
      <Filter filter={filter} onChange={handleFilterChange} />
      {countriesToShow.length === 1
        ? <Country country={countriesToShow[0]} />
        : <Matches countriesToShow={countriesToShow} onClick={(name) => setFilter(name)} />
      }
    </div>
  )
}

export default App
