import React, { useState } from 'react';

const Country = ({country,handleVisitedCountries,handleVisitedFlags}) => {

    const [visited,setVisited]=useState(false)
   const handleVisited=()=>{
    setVisited(visited ? false : true)
    handleVisitedCountries(country)

   }
   
    return (
        <div className={`border border-gray-200 shadow-2xl p-6 rounded-lg text-center ${visited && 'bg-red-400'}`}>
            <div className='space-y-3'>
              <div className='flex justify-center'>
                 <img  src={country.flags.flags.png} alt={country.flags.flags.al} />
              </div>
            <h3 className='text-xl font-bold text-red-700'>Name:{country.name.common}</h3>
            <p className='font-semibold'>Population:{country.population.population}</p>
            <p className='font-bold'>Area:{country.area.area}  {country.area.area>300000?"Big Country":"Small Country"}</p>
            <button onClick={handleVisited} 
             className='text-white hover:px-6 hover:py-4 px-4 py-2 rounded-lg hover:bg-gray-700 bg-red-700'>{visited ? "Visited" : "Not Visited"}</button>
             <button className='text-white hover:px-6 hover:py-4 px-4 py-2 rounded-lg hover:bg-gray-700 bg-red-700'
              onClick={()=>{handleVisitedFlags(country.flags.flags.png)}}>Add Visited Flags</button>
            </div>
           
        </div>
    );
};

export default Country;