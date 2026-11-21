const Matches = ({ countriesToShow, onClick }) => {

    return (
        <div>
            {countriesToShow.length === 0
            ? <p>Too many matches, specify another filter</p>
            : countriesToShow.map(country => (
                <div key={country.name.common}>
                    {country.name.common}
                    <button onClick={() => onClick(country.name.common)}>show</button>
                </div>
            ))}
        </div>
    )
}

export default Matches