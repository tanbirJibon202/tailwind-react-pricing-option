import { Suspense } from 'react'
import './App.css'
import Navbar from "./components/Navbar/Navbar"
import PricingOption from './components/PricingOptions/PricingOption'


const pricingPromise = fetch('pricingData.jsx').then(res => res.json());

function App() {
  return (
    <>
       <header>
          <Navbar></Navbar>
       </header>
       <main>
          <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
              <PricingOption pricingPromise={pricingPromise}></PricingOption>
          </Suspense>
       </main>
    </>
  )
}

export default App
