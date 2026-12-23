import { useState } from 'react'
import Heading from './components/Heading'
import Person from './components/Person'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'


function App() {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchFilter, setSearchFilter] = useState('')

  const addPerson = (event) => {
    event.preventDefault()

    const nameExist = persons.some((person) => person.name.trim().toLowerCase() === newName.trim().toLowerCase())

    if (nameExist) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }
    setPersons(persons.concat(personObject))
    setNewName('')
    setNewNumber('')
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
