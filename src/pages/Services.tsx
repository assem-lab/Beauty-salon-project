
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import makeupImage from '../assets/images/prof-makeup.jpg';
import lashImage from '../assets/images/lash-styling.jpg';
import './Services.css';

const services = [
    {
        name: 'Classic Manicure',
        category: 'NAIL CARE',
        description: 'A perfect manicure for beautiful and well-groomed nails.',
        price: '8 000 ₸',
        duration: '60 min',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&q=85',
    },
    {
        name: 'Luxury Facial',
        category: 'SKIN CARE',
        description: 'A refreshing facial treatment for healthy, glowing skin.',
        price: '18 000 ₸',
        duration: '75 min',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=85',
    },
    {
        name: 'Hair Styling',
        category: 'HAIR CARE',
        description: 'Professional styling for your perfect everyday look.',
        price: '12 000 ₸',
        duration: '60 min',
        image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=700&q=85',
    },
    {
        name: 'Relaxing Massage',
        category: 'SPA & WELLNESS',
        description: 'Relax your body and mind with a soothing massage.',
        price: '20 000 ₸',
        duration: '60 min',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&q=85',
    },
    {
        name: 'Professional Makeup',
        category: 'MAKEUP',
        description: 'A beautiful makeup look for your special occasions.',
        price: '15 000 ₸',
        duration: '90 min',
        image: makeupImage,
    },
    {
        name: 'Lash & Brow Styling',
        category: 'LASH & BROW',
        description: 'Enhance your natural beauty with perfectly styled brows and lashes.',
        price: '10 000 ₸',
        duration: '45 min',
        image: lashImage,
    },
];

function Services() {
    return (
        <main className="services-page">

            <section className="services-banner">
                <span>DISCOVER YOUR BEAUTY</span>
                <h1>Our Services</h1>
                <p>Thoughtfully designed treatments to make you feel your best.</p>
                <div className="banner-breadcrumb">
                    <Link to="/">Home</Link> / Services
                </div>
            </section>

            <section className="container section">
                <div className="section-heading">
                    <span>EXPLORE OUR TREATMENTS</span>
                    <h2>Find Your Perfect Treatment</h2>
                    <p>Choose from our selection of beauty and wellness services.</p>
                </div>

                <div className="services-page-grid">
                    {services.map((service) => (
                        <article className="catalog-card" key={service.name}>
                            <div className="catalog-image">
                                <img src={service.image} alt={service.name} />
                                <span>{service.category}</span>
                            </div>

                            <div className="catalog-info">
                                <h3>{service.name}</h3>
                                <p>{service.description}</p>

                                <div className="catalog-duration">
                                    <Clock size={14} />
                                    {service.duration}
                                </div>

                                <div className="catalog-bottom">
                                    <strong>{service.price}</strong>
                                    <Link
                                        to="/booking"
                                        state={{ service: service.name }}
                                    >
                                        Book Now <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

        </main>
    );
}

export default Services;
