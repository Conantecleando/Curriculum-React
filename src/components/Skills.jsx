import React from 'react';

const Skills = () => {
    const techSkills = [
        { name: 'JavaScript', icon: 'fa-brands fa-js' },
        { name: 'Java', icon: 'fa-brands fa-java' },
        { name: 'React', icon: 'fa-brands fa-react' },
        { name: 'TypeScript', icon: 'fa-solid fa-code' },
        { name: 'HTML5', icon: 'fa-brands fa-html5' },
        { name: 'CSS3', icon: 'fa-brands fa-css3-alt' },
        { name: 'Git', icon: 'fa-brands fa-git-alt' },
        { name: 'GitHub', icon: 'fa-brands fa-github' },
    ];

    const softSkills = [
        { name: 'Cohesión de grupo', icon: 'fa-solid fa-people-group' },
        { name: 'Liderazgo', icon: 'fa-solid fa-user-gear' },
        { name: 'Resiliencia', icon: 'fa-solid fa-shield-heart' },
        { name: 'Creatividad', icon: 'fa-solid fa-lightbulb' },
        { name: 'Inteligencia Emocional', icon: 'fa-solid fa-brain' }
    ];

    return (
        <section id="skills" className="skills">
            <div className="container">
                <div className="section-title">
                    <span>Mis herramientas</span>
                    <h2>Habilidades</h2>
                </div>

                <div className="skills-wrapper">
                    <div className="skills-group">
                        <h3 className="group-title">Técnicas</h3>
                        <div className="skills-grid">
                            {techSkills.map((skill, index) => (
                                <div key={index} className="skill-item">
                                    <i className={skill.icon}></i>
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="skills-group">
                        <h3 className="group-title">Soft-skills</h3>
                        <div className="skills-grid">
                            {softSkills.map((skill, index) => (
                                <div key={index} className="skill-item">
                                    <i className={skill.icon}></i>
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
