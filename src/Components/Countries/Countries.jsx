import React, { use } from 'react';
import Country from '../Country/Country';
import './Countries.css'



const Countries = ({CountriesPromise}) => {
    const countriesData = use(CountriesPromise)
    const countries = countriesData.countries;
    console.log(countries);
    return (
        <div >
            <h1>mother fukcer: {countries.length} </h1>
            <div className='countries'>
                {
                    countries.map(country => <Country country=  {country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;