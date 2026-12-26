import { useState, useEffect } from 'react'
import Heading from './components/Heading'
import Person from './components/Person'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import personService from './services/persons'
import Notification from './components/Notification'


function App() {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchFilter, setSearchFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personService
      .getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const existingPerson = persons.find(
      (person) => person.name.trim().toLowerCase() === newName.toLowerCase()
    )

    // Actualizar número de una persona existente
    if (existingPerson) {
      const confirmReplace = window.confirm(
        `${existingPerson.name} is already added to phonebook, replace the old number with a new one?`
      )

      if (confirmReplace) {
        const updatedPerson = {
          ...existingPerson,
          number: newNumber,
        }

        personService
          .update(existingPerson.id, updatedPerson)
          .then((response) => {
            setPersons(
              persons.map((person) =>
                person.id !== existingPerson.id ? person : response.data
              )
            )
            setNewName('')
            setNewNumber('')
            showNotification(`Updated ${response.data.name}'s number`, 'success')
          })
          .catch(() => {
            showNotification(
              `Information of ${existingPerson.name} has already been removed from server`,
              'error'
            )
            setPersons(persons.filter((person) => person.id !== existingPerson.id))
            setNewName('')
            setNewNumber('')
          })
        
        return
      }
    }

    const personObject = {
      name: newName,
      number: newNumber
    }

    // Crear persona nueva
    personService
      .create(personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
        showNotification(`Added ${response.data.name}`)
      })

  }

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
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

  const handleDelete = (person) => {
    if (window.confirm(`Delete ${person.name} ?`)) {
      personService
        .remove(person.id)
        .then(() => {
          setPersons(persons.filter((p) => p.id !== person.id))
          showNotification(`Deleted ${person.name}`, 'success')
        })
        .catch(() => {
          showNotification(
            `Information of ${person.name} has already been removed from server`,
            'error'
          )
          setPersons(persons.filter((p) => p.id !== person.id))
        })
    }
  }


  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(searchFilter.toLowerCase())
  )

  return (
    <div>
      <Heading text='Phonebook' />
      <Notification notification={notification} />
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
        {personsToShow.map((person) => (
          <Person key={person.id} person={person} handleDelete={handleDelete} />
        ))}
      </div>
    </div>
  )
}

export default App
