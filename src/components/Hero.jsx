import React from 'react';
import { Link } from 'react-router-dom';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-content">
                    <span className="badge">Disponible para nuevos retos</span>
                    <h1>Hola, soy <span>David Roldán</span></h1>
                    <h2>Full Stack Developer</h2>
                    <p>Me integro bien en grupos de trabajo buscando optimizar el esfuerzo de los recursos manteniendo una organización analítica. Tengo una buena gestión del tiempo y adaptabilidad.</p>
                    <div className="hero-btns">
                        <Link to="/contact" className="btn-primary">Contactar</Link>
                        <Link to="/experience" className="btn-secondary">Ver Experiencia</Link>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="image-blob">
                        <img src={profileImg} alt="David Roldán García" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
