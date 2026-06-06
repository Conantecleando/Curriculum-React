import React from 'react';

const Experience = () => {
    const experiences = [
        {
            time: '2018 - 2024',
            title: 'Responsable de Taller, Postventa y Biomecánico',
            company: 'Cabberty, Micabike SL',
            tasks: [
                'Gestión integral de postventa y taller.',
                'Implementación de sistemas de gestión y protocolos.',
                'Gestión de compras y ventas.'
            ]
        },
        {
            time: '2013 - 2018',
            title: 'Responsable de Tienda',
            company: 'Cabberty, Micabike SL',
            tasks: [
                'Gestión de personal, marketing e inventario.',
                'Organización de eventos.',
                'Renovación de stock mediante estrategias de mercado.'
            ]
        },
        {
            time: '2008 - 2013',
            title: 'Vendedor y Mecánico',
            company: 'Rinorojo SL',
            tasks: [
                'Asesoría de ventas y mecánica especializada.',
                'Puesta en marcha de página web corporativa.'
            ]
        }
    ];

    return (
        <section id="experience" className="experience">
            <div className="container">
                <div className="section-title">
                    <span>Trayectoria</span>
                    <h2>Experiencia Profesional</h2>
                </div>
                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <div key={index} className="timeline-item">
                            <div className="time">{exp.time}</div>
                            <div className="content">
                                <h3>{exp.title}</h3>
                                <h4>{exp.company}</h4>
                                <ul>
                                    {exp.tasks.map((task, i) => (
                                        <li key={i}>{task}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
