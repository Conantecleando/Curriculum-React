import React from 'react';

const About = () => {
    const aboutCards = [
        {
            title: 'Perfil Profesional',
            desc: 'Desarrollador apasionado por la tecnología y la resolución de problemas, con una sólida base en desarrollo Full Stack.',
            icon: 'fa-user-tie'
        },
        {
            title: 'Ubicación',
            desc: 'Residencia estable en Málaga, España. Disponibilidad para trabajar en la zona.',
            icon: 'fa-location-dot'
        },
        {
            title: 'Movilidad',
            desc: 'Vehículo propio y disponibilidad para desplazamientos según sea necesario.',
            icon: 'fa-car'
        },
        {
            title: 'Idiomas',
            desc: 'Español nativo y actualmente cursando nivel B2 de Inglés.',
            icon: 'fa-language'
        },
        {
            title: 'Formación 42',
            desc: 'Nivel 3 alcanzado en Málaga_42 (Fundación Telefónica). Aprendizaje P2P y proyectos con deadline.',
            icon: 'fa-code-branch'
        },
        {
            title: 'DAM',
            desc: 'Cursando Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (IES Aguadulce).',
            icon: 'fa-laptop-code'
        }
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="section-title">
                    <span>Conóceme</span>
                    <h2>Sobre Mí</h2>
                </div>
                <div className="about-cards-grid">
                    {aboutCards.map((card, index) => (
                        <div key={index} className="about-card">
                            <div className="card-icon"><i className={`fa-solid ${card.icon}`}></i></div>
                            <h3>{card.title}</h3>
                            <p>{card.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
