import { useState } from 'react';
import './Country.css';

const Country = ({ country, handleVisitedCountries }) => {
    const [visited, setVisited] = useState(false)
    // console.log(handleVisitedCountries);

    // console.log(country.area.area);
    const handleClick = () => {
        //first way
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

    //    setVisited(visited ? false : true)
    setVisited(!visited)
    handleVisitedCountries(country)
    }
    return (
        <div className= {`country ${visited && 'visited-country'}`} >
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common} </h3>
            <p>official: {country.name.official} </p>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} <span> Country Size: {country.area.area > 300000 ? "Big Country": "Small Country"}</span></p>

            <button onClick={handleClick}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
                    
        </div>
    );
};

export default Country;