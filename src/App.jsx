import { Suspense } from 'react';
import './App.css';
import Countries from './components/Countries/Countries';

const CountriesPromise = fetch("https://openapi.programming-hero.com/api/all")
  .then(res => res.json());

function App() {
  return (
    <>
      <h1>react</h1>
      <Suspense fallback={<h3>Loading countries...</h3>}>
        <Countries CountriesPromise={CountriesPromise} />
      </Suspense>
    </>
  )
}

export default App;