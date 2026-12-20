import { useContext } from 'react'

import './App.css'

import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import HowItWorks from './components/HowItWorks/HowItWorks'
import Footer from './components/Footer/Footer'

import { StoreContext } from './store/StoreContext.js'

function App() {

    const { revision } = useContext(StoreContext)

    return (

        <>
            <Navbar />

            <Hero />

            <Services key={revision} />

            <HowItWorks />

            <Footer />
        </>

    )
}

export default App