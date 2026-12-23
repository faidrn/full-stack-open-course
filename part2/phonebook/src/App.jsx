import { useState } from 'react'
import Heading from './components/Heading'
import Person from './components/Person'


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
      number: newNumber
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
      <div>
        filter shown with <input value={searchFilter} onChange={handleFilterChange} />
      </div>
      <Heading text='add a new' />
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNumberChange} />
        </div>
        <div>
          <button type='submit'>add</button>
        </div>
      </form>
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
