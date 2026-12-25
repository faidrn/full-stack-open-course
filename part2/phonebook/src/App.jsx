import { useState, useEffect } from 'react'
import Heading from './components/Heading'
import Person from './components/Person'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import axios from 'axios'


function App() {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchFilter, setSearchFilter] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const nameExist = persons.some((person) => person.name.trim().toLowerCase() === newName.trim().toLowerCase())

    if (nameExist) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
      name: newName,
      number: newNumber
    }

    axios
      .post('http://localhost:3001/persons', personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
      })

  }


  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setSearchFilter(event.target.value)

  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(searchFilter.toLowerCase())
  )

  return (
    <div>
      <Heading text='Phonebook' />
      <Filter searchFilter={searchFilter} handleFilterChange={handleFilterChange} />
      <Heading text='add a new' />
      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />
      <Heading text='Numbers' />

      <div>
        {personsToShow.map(person => 
          <Person key={person.id} name={person.name} number={person.number} />
        )}
      </div>
    </div>
  )
}

export default App
