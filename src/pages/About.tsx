
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './About.css';

function About() {
    const location = useLocation();

    useEffect(() => {
        if (location.hash === '#contact') {
            setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                });
            }, 100);
        }
    }, [location.pathname, location.hash]);
    return (
        <main className="about-page">

            <section className="about-banner">
                <span>GET TO KNOW US</span>
                <h1>About ÉCLAT</h1>
                <p>A place where beauty meets care.</p>
            </section>

            <section className="about-intro container section">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000&q=85"
                        alt="ÉCLAT beauty salon interior"
                    />
                </div>

                <div className="about-text">
                    <span>OUR STORY</span>
                    <h2>Beauty is More Than Appearance</h2>
                    <p>
                        Welcome to ÉCLAT Beauty Salon & Spa, a space created
                        for relaxation, confidence and self-care.
                    </p>
                    <p>
                        We believe that everyone deserves a moment to slow
                        down and feel special. Our team combines professional
                        expertise, personalized attention and carefully
                        selected beauty treatments.
                    </p>
                    <p>
                        Whether you visit us for a quick beauty treatment
                        or a relaxing spa experience, we want every visit
                        to feel exceptional.
                    </p>

                    <Link to="/booking" className="about-button">
                        Book Your Visit
                    </Link>
                </div>
            </section>

            <section className="about-values">
                <div className="container">
                    <div className="section-heading">
                        <span>WHAT WE BELIEVE IN</span>
                        <h2>Our Values</h2>
                    </div>

                    <div className="values-grid">
                        <div>
                            <span>01</span>
                            <h3>Quality</h3>
                            <p>We pay attention to every detail of our services.</p>
                        </div>

                        <div>
                            <span>02</span>
                            <h3>Care</h3>
                            <p>Your comfort and individual needs come first.</p>
                        </div>

                        <div>
                            <span>03</span>
                            <h3>Confidence</h3>
                            <p>We help you feel beautiful and confident.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-section container section" id="contact">
                <div className="section-heading">
                    <span>WE WOULD LOVE TO SEE YOU</span>
                    <h2>Get in Touch</h2>
                    <p>Have a question? Contact our team.</p>
                </div>

                <div className="contact-grid">
                    <div className="contact-card">
                        <MapPin size={25} />
                        <h3>Our Location</h3>
                        <p>Almaty, Kazakhstan</p>
                    </div>

                    <div className="contact-card">
                        <Phone size={25} />
                        <h3>Phone Number</h3>
                        <p>+7 (700) 123-45-67</p>
                    </div>

                    <div className="contact-card">
                        <Mail size={25} />
                        <h3>Email Address</h3>
                        <p>hello@eclat-beauty.com</p>
                    </div>

                    <div className="contact-card">
                        <Clock size={25} />
                        <h3>Working Hours</h3>
                        <p>Mon – Sat: 09:00 – 20:00</p>
                    </div>
                </div>

                <div className="social-contact">
                    <FaInstagram size={20} />
                    <span>Follow us on Instagram: @eclat.beauty</span>
                </div>
            </section>

            <section className="about-cta">
                <h2>Your Moment of Beauty Awaits</h2>
                <p>Take a break, relax and let us take care of you.</p>
                <Link to="/booking">Book an Appointment</Link>
            </section>

        </main>
    );
}

export default About;
