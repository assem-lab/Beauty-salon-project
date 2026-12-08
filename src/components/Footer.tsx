
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaInstagram, FaPinterestP } from 'react-icons/fa';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">

                <div className="footer-brand">
                    <Link to="/" className="footer-logo">ÉCLAT</Link>
                    <span>BEAUTY SALON & SPA</span>
                    <p>
                        A place where beauty meets care.
                        Discover your natural beauty and
                        enjoy a moment just for yourself.
                    </p>

                    <div className="footer-socials">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer">
                            <FaInstagram />
                        </a>
                        <a href="https://pinterest.com" target="_blank" rel="noreferrer">
                            <FaPinterestP />
                        </a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/services">Our Services</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/booking">Book Appointment</Link>
                    <Link to="/about#contact">Contact</Link>
                </div>

                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p><MapPin size={16} /> Almaty, Kazakhstan</p>
                    <p><Phone size={16} /> +7 (700) 123-45-67</p>
                    <p><Mail size={16} /> hello@eclat-beauty.com</p>
                    <p><Clock size={16} /> Mon – Sat: 09:00 – 20:00</p>
                </div>

                <div className="footer-newsletter">
                    <h3>Stay Connected</h3>
                    <p>Follow our beauty journey and discover special offers.</p>
                    <Link to="/services" className="footer-newsletter-button">
                        Explore Services
                    </Link>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 ÉCLAT Beauty Salon & Spa. All rights reserved.</p>
                <span>Made with care and elegance.</span>
            </div>
        </footer>
    );
}

export default Footer;
