import {
  ArrowRight,
  Clock3,
  MapPin,
  Music2,
  ShieldCheck,
  Speaker,
  MessageCircle,
} from "lucide-react";

const whatsapp = "https://wa.me/";

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#inicio">
          <span className="mark">☠</span>
          <span>ESTUDIOS PIRATA</span>
        </a>
        <nav>
          <a href="#salas">Salas</a>
          <a href="#equipos">Equipos</a>
          <a href="#precios">Precios</a>
          <a href="#ubicacion">Ubicación</a>
        </nav>
        <a className="button small" href={whatsapp}>Reservar</a>
      </header>

      <section className="hero" id="inicio">
        <div className="heroContent">
          <div className="eyebrow">SANTS · BARCELONA</div>
          <h1>Tu espacio para <span>hacer ruido.</span></h1>
          <p>
            Salas de ensayo y alquiler de equipo para músicos, bandas y proyectos
            creativos. Fácil de reservar, precios claros y material listo para trabajar.
          </p>
          <div className="actions">
            <a className="button" href={whatsapp}>
              Reservar por WhatsApp <ArrowRight size={18} />
            </a>
            <a className="ghost" href="#precios">Ver tarifas</a>
          </div>
          <div className="heroStats">
            <div><strong>Desde 10 €</strong><span>/ hora</span></div>
            <div><strong>Sants</strong><span>Barcelona</span></div>
            <div><strong>Flexible</strong><span>por horas</span></div>
          </div>
        </div>

        <div className="heroVisual">
          <div className="skull">☠</div>
          <div className="visualText">ESTUDIOS<br/>PIRATA</div>
          <div className="line"/>
        </div>
      </section>

      <section className="section" id="salas">
        <div className="sectionHead">
          <span className="eyebrow">SALAS DE ENSAYO</span>
          <h2>Entra, conecta y toca.</h2>
          <p>Espacios preparados para ensayar sin complicaciones.</p>
        </div>
        <div className="cards three">
          <article className="card">
            <Music2 />
            <h3>Ensayos</h3>
            <p>Salas para bandas, músicos y sesiones de práctica.</p>
          </article>
          <article className="card">
            <Clock3 />
            <h3>Reserva flexible</h3>
            <p>Paga por horas y adapta el horario a tu sesión.</p>
          </article>
          <article className="card">
            <ShieldCheck />
            <h3>Sin complicaciones</h3>
            <p>Precios claros, contacto directo y atención rápida.</p>
          </article>
        </div>
      </section>

      <section className="section alt" id="equipos">
        <div className="split">
          <div>
            <span className="eyebrow">ALQUILER DE EQUIPOS</span>
            <h2>Equipo cuando lo necesitas.</h2>
            <p className="lead">
              Backline, sonido y material para ensayos, eventos y proyectos.
              Consulta disponibilidad y presupuesto directamente.
            </p>
            <a className="textLink" href={whatsapp}>
              Consultar equipo disponible <ArrowRight size={17} />
            </a>
          </div>
          <div className="equipmentPanel">
            <div><Speaker/><span>Sonido y PA</span></div>
            <div><Music2/><span>Backline</span></div>
            <div><Clock3/><span>Alquiler por horas o días</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="precios">
        <div className="sectionHead centered">
          <span className="eyebrow">TARIFAS</span>
          <h2>Precios simples.</h2>
        </div>

        <div className="pricing">
          <article className="priceCard featured">
            <span className="tag">TARIFA DÍA</span>
            <h3>10 €<small>/h</small></h3>
            <p>Reservas antes de las 15:00.</p>
            <a className="button full" href={whatsapp}>Reservar</a>
          </article>

          <article className="priceCard">
            <span className="tag">TARIFA ESTÁNDAR</span>
            <h3>15 €<small>/h</small></h3>
            <p>Horario habitual de tarde y noche.</p>
            <a className="ghost full" href={whatsapp}>Consultar</a>
          </article>
        </div>

        <p className="fineprint">
          Cancelaciones con al menos 24 horas de antelación.
        </p>
      </section>

      <section className="section location" id="ubicacion">
        <div>
          <span className="eyebrow">DÓNDE ESTAMOS</span>
          <h2>En Sants, cerca de ti.</h2>
          <p>
            Estamos en Barcelona, en la zona de Sants. Contacta para recibir
            ubicación exacta, disponibilidad y acceso.
          </p>
        </div>
        <div className="locationCard">
          <MapPin />
          <div>
            <strong>Sants · Barcelona</strong>
            <span>Reserva previa</span>
          </div>
        </div>
      </section>

      <section className="cta">
        <MessageCircle size={34}/>
        <h2>¿Ensayamos?</h2>
        <p>Escríbenos y te confirmamos disponibilidad.</p>
        <a className="button" href={whatsapp}>
          Reservar por WhatsApp <ArrowRight size={18}/>
        </a>
      </section>

      <footer>
        <div className="brand">
          <span className="mark">☠</span>
          <span>ESTUDIOS PIRATA</span>
        </div>
        <span>Barcelona · Sants</span>
      </footer>
    </main>
  );
}
