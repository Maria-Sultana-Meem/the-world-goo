import React, { use, useState } from 'react'
import Country from '../Country/Country'

const Countries = ({contriesPromise}) => {
    const [visitedCountries,setVisitedCountries]=useState([])
    const [visitedFlags,setVisitedFlags]=useState([])
    const handleVisitedCountries=(country)=>{
          const newVisitedCountrie=[...visitedCountries,country] 
          setVisitedCountries(newVisitedCountrie)
    }
    const handleVisitedFlags=(flag)=>{
      const newVisitedFlags=[...visitedFlags,flag]
      setVisitedFlags(newVisitedFlags)

    }
    const countriesData = use(contriesPromise)
    const countries=countriesData.countries
    
  return (
    <>
    <h1  className='max-w-6xl mx-auto font-bold text-3xl mt-5 text-green-700'>Total Countries : {countries.length}</h1>
    <h3 className='max-w-6xl mx-auto font-bold text-2xl mt-5 text-red-700'>Total  Visited Country :{visitedCountries.length}</h3>
    <h3 className='max-w-6xl mx-auto font-bold text-2xl mt-5 text-red-700'>Total Visited Flags :{visitedFlags.length}</h3>

    <ol  className='max-w-6xl mx-auto font-bold text-xl list-decimal mt-5 text-blue-700' >
      {
        visitedCountries.map(country=><li key={country.cca3.cca3}>{country.name.common}</li>)
      }
    </ol>
    <div className='grid grid-cols-3 md:grid-cols-6 gap-10 mt-10 max-w-6xl mx-auto border border-gray-200 p-4 rounded-lg'>
      {
        visitedFlags.map((flag,index)=><img key={index} className='w-40' src={flag} ></img>)
      }
    </div>
    <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-10 max-w-6xl mx-auto'>
      
    {
        countries.map(country=> <Country key={country.cca3.cca3}
          handleVisitedFlags={handleVisitedFlags}
           handleVisitedCountries={handleVisitedCountries}
           country={country}></Country>)
    }
    </div>
    



    </>
    
  )
}

export default Countries