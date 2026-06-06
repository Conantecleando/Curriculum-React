import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header>
            <nav>
                <NavLink to="/" className="logo" onClick={closeMenu}>DR<span>G</span></NavLink>

                <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <ul>
                        <li><NavLink to="/" onClick={closeMenu}>Inicio</NavLink></li>
                        <li><NavLink to="/about" onClick={closeMenu}>Sobre Mí</NavLink></li>
                        <li><NavLink to="/skills" onClick={closeMenu}>Habilidades</NavLink></li>
                        <li><NavLink to="/experience" onClick={closeMenu}>Experiencia</NavLink></li>
                        <li><NavLink to="/education" onClick={closeMenu}>Formación</NavLink></li>
                        <li><NavLink to="/contact" onClick={closeMenu}>Contacto</NavLink></li>
                    </ul>
                    <div className="nav-cta mobile-only">
                        <a href="mailto:davidroldangarcia0@gmail.com" className="btn-small">Contrátame</a>
                    </div>
                </div>

                <div className="nav-cta desktop-only">
                    <a href="mailto:davidroldangarcia0@gmail.com" className="btn-small">Contrátame</a>
                </div>

                <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                    <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>
            </nav>
        </header>
    );
};

export default Header;
