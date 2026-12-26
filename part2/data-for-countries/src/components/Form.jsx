const Form = ({
    filterCountries,
    filterCountry,
    handleCountryChange
}) => {
    return (
        <form onSubmit={filterCountries}>
            <p>find countries</p> {' '}
            <input 
                value={filterCountry} 
                onChange={handleCountryChange}
            />
        </form>
    )
}

export default Form