const Person = ({ person, handleDelete }) => {
    return (
        <div>
            <p>
                {person.name} {person.number} {' '}
                <button onClick={() => handleDelete(person)}>delete</button>
            </p>
        </div>
    )
}

export default Person