import { useState } from 'react'
import Person from './components/Person'


function App() {
  const [persons, setPersons] = useState([
    { name: 'Artos Hellas'}
  ])
  const [newName, setNewName] = useState('')

  const addPerson = (event) => {
    event.preventDefault()

    const nameExist = persons.some((person) => person.name.trim().toLowerCase() === newName.trim().toLowerCase())

    if (nameExist) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
      name: newName
    }
    setPersons(persons.concat(personObject))
    setNewName('')
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          <button type='submit'>add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {persons.map(person => 
          <Person key={person.name} name={person.name} />
        )}
      </div>
    </div>
  )
}

export default App
