import React from 'react';

const Education = () => {
    const education = [
        {
            title: 'Bootcamp Web-FullStack Developer Java',
            school: 'Fundación Esplai (2024)',
            desc: 'React, TypeScript, Java, Git/GitHub.',
            icon: 'fa-graduation-cap'
        },
        {
            title: 'Técnico Superior DAM',
            school: 'IES Aguadulce (Actualidad)',
            desc: 'Desarrollo de Aplicaciones Multiplataforma.',
            icon: 'fa-laptop-code'
        },
        {
            title: 'Aprendizaje P2P Málaga_42',
            school: 'Fundación Telefónica (2022-2024)',
            desc: 'Nivel 3, Programación en C, Gestión de proyectos.',
            icon: 'fa-users'
        },
        {
            title: 'Máster Dirección Entidades Deportivas',
            school: 'IESPORT (2016)',
            desc: 'Gestión de recursos y captación de patrocinadores.',
            icon: 'fa-medal'
        }
    ];

    return (
        <section id="education" className="education">
            <div className="container">
                <div className="section-title">
                    <span>Formación</span>
                    <h2>Educación</h2>
                </div>
                <div className="edu-grid">
                    {education.map((edu, index) => (
                        <div key={index} className="edu-card">
                            <div className="edu-icon"><i className={`fa-solid ${edu.icon}`}></i></div>
                            <h3>{edu.title}</h3>
                            <p className="school">{edu.school}</p>
                            <p>{edu.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
