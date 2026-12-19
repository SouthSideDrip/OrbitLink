import './ServiceCard.css'
import { useEffect, useRef, useState } from 'react'

function ServiceCard({ service ,index }) {

    const cardRef = useRef(null)
    const [isVisible,setIsVisible] = useState(false)
    useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
        }
    }, { threshold: 0.2 })

    observer.observe(cardRef.current)

    return () => observer.disconnect()
}, [])
    return (
        <article ref={cardRef} className={`service-card ${isVisible ? 'visible' : ''}`}
        style={{ '--delay': `${index * 0.1}s` }}
        >

            <div className="service-card-image">
                <img
                src={service.imageUrl}
                alt={service.name}
                loading="lazy"
                />
            </div>

            <div className="service-card-content">

             <h3>{service.name}</h3>

                <p className="service-description">
                    {service.description}
                </p>

            <div className="service-details">
                    <span>{service.durationMinutes} min</span>
                    <span>{service.stock} available</span>
            </div>

            <div className="service-card-footer">
                <span className="service-price">
                    ${service.price.toFixed(2)}
                </span>

                <button className="add-cart-button"
                        disabled={service.stock <= 0}
                        >
                    {service.stock > 0 ? "Add to cart" : "Out of stock"}
                </button>

            </div>

            </div>
        </article>
    )


}

export default ServiceCard