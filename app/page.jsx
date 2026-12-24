import Main from './main';
import Computer from './computer';
import Navigation from './navigation';
import ContactButton from './contact-button';
import { SaleDemo, TimeCalculator, GuidedConsultation } from './service-tools';
import { Applications, Arrow, Automation, Browser, Chat, Connection } from './icons';
import { experience } from './experience';
import { email, github, linkedin } from './profile';

function Brand() {
  return <a className="brand" href="#inicio">
    <img src="/icon.svg" alt="" width="40" height="40" />
    Marco Savarino
  </a>;
}

function Header() {
  return <header className="site-header wrap">
    <Brand />
    <Navigation>
      <a href="#servicios">Servicios</a>
      <a href="#demo">Demo</a>
      <a href="#experiencia">Experiencia</a>
    </Navigation>
    <a aria-label="Contacto" className="contact-link" href="#contacto"><Chat /> Contacto</a>
  </header>;
}

function Hero() {
  return <section className="hero wrap" aria-labelledby="oferta">
    <div className="intro">
      <h1 id="oferta">Software<br />a medida<span>.</span></h1>
      <p>Soy <strong>Marco Savarino</strong>, desarrollador en <strong>{experience[0].company}</strong>.
        Creo sitios web, aplicaciones y automatizaciones para tu negocio.</p>
      <div className="hero-actions">
        <ContactButton>Contame tu idea<span className="sr-only"> por WhatsApp</span></ContactButton>
        <a href="#servicios">Ver servicios
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 1v15m-6-6 6 6 6-6"/>
          </svg>
        </a>
      </div>
    </div>
    <Computer />
  </section>;
}

function Service({ icon, title, children, tool }) {
  return <details className="service" data-reveal="">
    <summary>{icon}{title}<span aria-hidden="true" /></summary>
    <div className="service-body"><p>{children}</p>{tool}</div>
  </details>;
}

function Services() {
  return <section className="split wrap" id="servicios">
    <div>
      <h2>Servicios</h2>
      <a className="consult-link" href="#consulta">Ayudame a elegir <span aria-hidden="true">↓</span></a>
    </div>
    <div>
      <Service title="Sitios web y tiendas online" icon={<Browser />}>
        Desde una página para presentar tus servicios y recibir consultas hasta una tienda con catálogo, carrito y pagos online.
      </Service>
      <Service title="Aplicaciones y sistemas internos" icon={<Applications />}>
        Desarrollo aplicaciones para que tu equipo pueda gestionar turnos, pedidos o stock en un solo lugar, con permisos para cada persona.
      </Service>
      <Service title="Automatizaciones y bots" icon={<Automation />} tool={<TimeCalculator />}>
        Automatizo tareas que hoy hacés a mano, como pasar datos de un formulario a una planilla o responder consultas frecuentes por WhatsApp.
      </Service>
      <Service title="APIs e integraciones" icon={<Connection />}>
        Conecto las herramientas que ya usás. Por ejemplo, tu tienda puede consultar el costo de un envío y actualizar el inventario al confirmar una venta.
      </Service>
    </div>
  </section>;
}

function Experience() {
  return <section className="split wrap" id="experiencia">
    <h2>Experiencia</h2>
    <ol className="career">
      {experience.map(job => <li key={job.id} data-reveal="">
        <h3>{job.company}</h3>
        <span>{job.note}</span>
        <strong>{job.role}</strong>
        {job.detail && <p>{job.detail}</p>}
      </li>)}
    </ol>
  </section>;
}

function Footer() {
  return <footer id="contacto">
    <div className="wrap">
      <div className="invitation">
        <div>
          <h2>¿Qué tenés en mente?</h2>
          <p>Contame qué querés crear o qué parte de tu trabajo te gustaría simplificar.</p>
        </div>
        <div className="contact-options">
          <ContactButton>Escribime por WhatsApp</ContactButton>
          <a href={'mailto:' + email}>{email}</a>
        </div>
      </div>
      <div className="credits">
        <Brand />
        <a href={linkedin}>LinkedIn <Arrow /></a>
        <a href={github}>GitHub <Arrow /></a>
      </div>
    </div>
  </footer>;
}

export default function Home() {
  return <div className="site" id="inicio">
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <Header />
    <Main>
      <Hero />
      <Services />
      <SaleDemo />
      <Experience />
      <GuidedConsultation />
    </Main>
    <Footer />
  </div>;
}
