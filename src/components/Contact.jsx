import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="section-title">
                    <span>Hablemos</span>
                    <h2>Contacto</h2>
                </div>
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <div className="contact-card">
                            <i className="fa-solid fa-envelope"></i>
                            <h3>Email</h3>
                            <p>davidroldangarcia0@gmail.com</p>
                            <a href="mailto:davidroldangarcia0@gmail.com">Enviar mensaje</a>
                        </div>
                        <div className="contact-card">
                            <i className="fa-solid fa-phone"></i>
                            <h3>Teléfono</h3>
                            <p>+34 676 864 079</p>
                            <a href="tel:676864079">Llamar ahora</a>
                        </div>
                    </div>

                    <div className="contact-social">
                        <h3>Encuéntrame en</h3>
                        <div className="social-links large">
                            <a href="https://github.com/Conantecleando" target="_blank" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                            <a href="https://www.linkedin.com/in/david-rold%C3%A1n-garc%C3%ADa-86625483/" target="_blank" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
