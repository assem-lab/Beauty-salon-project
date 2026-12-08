
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Sparkles,
    Heart,
    Clock,
    Star
} from 'lucide-react';
import './Home.css';

const categories = [
    { name: 'Hair Styling', icon: '✂', description: 'Haircuts & styling' },
    { name: 'Nail Studio', icon: '✧', description: 'Manicure & pedicure' },
    { name: 'Facial Care', icon: '❀', description: 'Skin treatments' },
    { name: 'Makeup', icon: '◈', description: 'Professional makeup' },
    { name: 'Massage', icon: '☼', description: 'Relax & recharge' },
    { name: 'Lash & Brow', icon: '♡', description: 'Beauty details' },
];

const services = [
    {
        name: 'Classic Manicure',
        category: 'NAIL CARE',
        price: '8 000 ₸',
        duration: '60 min',
        rating: '4.9',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&q=85',
    },
    {
        name: 'Luxury Facial',
        category: 'SKIN CARE',
        price: '18 000 ₸',
        duration: '75 min',
        rating: '5.0',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=85',
    },
    {
        name: 'Hair Styling',
        category: 'HAIR CARE',
        price: '12 000 ₸',
        duration: '60 min',
        rating: '4.8',
        image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=700&q=85',
    },
    {
        name: 'Relaxing Massage',
        category: 'SPA & WELLNESS',
        price: '20 000 ₸',
        duration: '60 min',
        rating: '4.9',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&q=85',
    },
];

function Home() {
    return (
        <main className="home">

            {/* HERO SECTION */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-label">
                        <Sparkles size={14} /> YOUR BEAUTY, OUR PASSION
                    </span>

                    <h1>
                        Discover Your
                        <br />
                        <em>Natural Beauty</em>
                    </h1>

                    <p>
                        Experience the art of beauty and relaxation.
                        Indulge in luxurious treatments designed
                        to make you feel your absolute best.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/booking" className="primary-button">
                            Book Appointment <ArrowRight size={16} />
                        </Link>

                        <Link to="/services" className="secondary-button">
                            Explore Services
                        </Link>
                    </div>

                    <div className="hero-note">
                        <div className="hero-stars">
                            <Star size={15} fill="currentColor" />
                            <Star size={15} fill="currentColor" />
                            <Star size={15} fill="currentColor" />
                            <Star size={15} fill="currentColor" />
                            <Star size={15} fill="currentColor" />
                        </div>
                        <span>Making every visit special</span>
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&q=90"
                        alt="Elegant beauty salon interior"
                    />

                    <div className="hero-image-caption">
                        <span>THE LUMIÈRE EXPERIENCE</span>
                        <strong>Beauty is an art.</strong>
                    </div>
                </div>

                <div className="hero-decoration">L</div>
            </section>

            {/* CATEGORIES */}
            <section className="section categories-section">
                <div className="container">
                    <div className="section-heading">
                        <span>EXPLORE OUR WORLD</span>
                        <h2>Our Beauty Services</h2>
                        <p>Everything you need to look and feel wonderful.</p>
                    </div>

                    <div className="categories-grid">
                        {categories.map((category) => (
                            <Link
                                to="/services"
                                className="category-card"
                                key={category.name}
                            >
                                <div className="category-icon">{category.icon}</div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED SERVICES */}
            <section className="section featured-section">
                <div className="container">
                    <div className="featured-top">
                        <div className="section-heading left-heading">
                            <span>OUR SIGNATURE TREATMENTS</span>
                            <h2>Popular Treatments</h2>
                            <p>A little luxury, a lot of self-care.</p>
                        </div>

                        <Link to="/services" className="view-all">
                            View All Services <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="services-grid">
                        {services.map((service) => (
                            <article className="service-card" key={service.name}>
                                <div className="service-image">
                                    <img src={service.image} alt={service.name} />
                                    <button className="favorite-button" aria-label="Add to favorites">
                                        <Heart size={18} />
                                    </button>
                                </div>

                                <div className="service-info">
                                    <span className="service-category">{service.category}</span>
                                    <h3>{service.name}</h3>

                                    <div className="service-meta">
                                        <span><Star size={13} fill="currentColor" /> {service.rating}</span>
                                        <span><Clock size={13} /> {service.duration}</span>
                                    </div>

                                    <div className="service-bottom">
                                        <strong>{service.price}</strong>
                                        <Link to="/booking">Book Now</Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* SPECIAL OFFER */}
            <section className="offer-section">
                <div className="offer-image">
                    <img
                        src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1400&q=85"
                        alt="Relaxing spa treatment"
                    />
                </div>

                <div className="offer-content">
                    <span> A SPECIAL TREAT FOR YOU </span>
                    <h2>Your Moment of
                        <br />
                        <em>Pure Relaxation</em>
                    </h2>
                    <p>
                        Enjoy 20% off your first visit.
                        Discover your new favorite beauty ritual
                        at Lumière Beauty Salon & Spa.
                    </p>
                    <Link to="/booking" className="primary-button">
                        Claim Your Offer <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="section why-section">
                <div className="container">
                    <div className="section-heading">
                        <span>WHY LUMIÈRE</span>
                        <h2>Beauty With a Personal Touch</h2>
                    </div>

                    <div className="benefits-grid">
                        <div className="benefit">
                            <Sparkles size={27} />
                            <h3>Expert Specialists</h3>
                            <p>Our talented team brings experience and passion to every treatment.</p>
                        </div>

                        <div className="benefit">
                            <Heart size={27} />
                            <h3>Personalized Care</h3>
                            <p>Every service is thoughtfully tailored to your individual needs.</p>
                        </div>

                        <div className="benefit">
                            <Star size={27} />
                            <h3>Premium Products</h3>
                            <p>We use carefully selected products for beautiful results.</p>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}

export default Home;
