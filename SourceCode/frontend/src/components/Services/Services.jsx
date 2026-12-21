import { useState, useEffect,useContext } from 'react'
import { StoreContext } from '../../store/StoreContext'
import './Services.css'
import ServiceCard from '../ServiceCard/ServiceCard'

function Services() {

    const [services, setServices] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { revision } = useContext(StoreContext)
    
    useEffect(() => {

    fetch('http://localhost:8080/api/services')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch services')
            }

            return response.json()
        })


        .then(data => {
            const sortedServices = [...data].sort(
                (a, b) => a.id - b.id
            )

            setServices(sortedServices)
        })
        
        .catch(error => {
            setError(error.message)
        })
        .finally(() => {
            setLoading(false)
        })

}, [revision])
    
    return (
        <section className="services" id="services">
            <h2>Satellite Services
            </h2>
            {loading && <p>Loading services...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && services.length === 0 && (
            <p>No services available.</p>
             )}


            <div className="services-grid">
                {services.map((service, index) => (
                <ServiceCard
                key={service.id}
                service={service}
                index={index}
                        />
            ))}
            </div>
            
        </section>
    )
}

export default Services