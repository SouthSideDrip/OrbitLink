import './HowItWorks.css'
function HowItWorks(){

    const steps = [
                {
                    id: 1,
                    title: "Create an Account",
                    description: "Sign up to start using OrbitLink services."
                },
                {
                    id: 2,
                    title: "Choose a Service",
                    description: "Explore available satellite services and select the one that fits your mission."
                },
                {
                    id: 3,
                    title: "Place your Order",
                    description: "Add services to your cart, review your selections and confirm your order."
                },
                {
                    id: 4,
                    title: "Access your Service",
                    description: "View your purchased services and order details from your account."
                }
    ]

    return(
        <section className='how-it-works' id='how-it-works'>
            <h2>How It Works</h2>
            <div className='steps-grid'>
                {steps.map((step) => (
            <article className="step-card" key={step.id}>

            <span className="step-number">
                {step.id}
            </span>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

        </article>
    ))}
                
            </div>
        </section>
    )
}
export default HowItWorks