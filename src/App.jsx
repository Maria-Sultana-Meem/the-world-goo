
import { Suspense } from 'react'
import './App.css'
import Countries from './Components/countries/Countries'


const contriesPromise=fetch('https://openapi.programming-hero.com/api/all')
.then(res=>res.json())
function App() {
  
    return <>
      <Suspense  fallback={<p  className='max-w-6xl mx-auto text-center font-bold text-3xl mt-5 text-red-700'>Loading.......</p>}>

   <Countries contriesPromise={contriesPromise}></Countries>
      </Suspense>
   
    </>
  }

export default App
