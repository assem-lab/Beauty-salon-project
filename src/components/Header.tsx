
import { Link } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import './Header.css';

function Header() {
    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <span className="logo-name">ÉCLAT</span>
                    <span className="logo-subtitle">BEAUTY SALON & SPA</span>
                </Link>

                <nav className="navigation">
                    <Link to="/">Home</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/about#contact">Contact</Link>
                    <Link to="/appointments">Appointments</Link>
                </nav>

                <div className="header-actions">
                    <Search size={19} />
                    <ShoppingBag size={19} />
                    <Link to="/booking" className="book-button">
                        Book Appointment
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default Header;
