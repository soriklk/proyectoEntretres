import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const navigation = [
  { label: 'La taberna', href: '#taberna' },
  { label: 'Momentos', href: '#momentos' },
  { label: 'La carta', href: '#carta' },
  { label: 'Celebraciones', href: '#celebraciones' },
  { label: 'Contacto', href: '#contacto' },
]

const menuCategories = [
  {
    name: 'Ensaladas y arroces',
    image: '/images/menu-categories/ensaladas.jpg',
    detail: '/images/menu-categories/ensaladas-detail.jpg',
  },
  {
    name: 'Para picar',
    image: '/images/menu-categories/parapicar.jpg',
    detail: '/images/menu-categories/parapicar-detail.jpg',
  },
  {
    name: 'Raciones',
    image: '/images/menu-categories/raciones.jpg',
    detail: '/images/menu-categories/raciones-detail.jpg',
  },
  {
    name: 'De la mar',
    image: '/images/menu-categories/perritos.jpg',
    detail: '/images/menu-categories/perritos-detail.jpg',
  },
  {
    name: 'Carnes',
    image: '/images/menu-categories/carnes.jpg',
    detail: '/images/menu-categories/carnes-detail.jpg',
  },
  {
    name: 'Hamburguesas y sándwiches',
    image: '/images/menu-categories/hamburguesas.jpg',
    detail: '/images/menu-categories/hamburguesas-detail.jpg',
  },
  {
    name: 'Postres',
    image: '/images/menu-categories/postres.jpg',
    detail: '/images/menu-categories/postres-detail.jpg',
  },
  {
    name: 'Pizzas',
    image: '/images/menu-categories/pizzas.jpg',
    detail: '/images/menu-categories/pizzas-detail.jpg',
  },
]

const groupMenus = [
  { name: 'Menú económico', image: '/images/group-menus/menu-economico.jpg' },
  { name: 'Cóctel especial', image: '/images/group-menus/coctel-especial.jpg' },
  { name: 'Menú individual', image: '/images/group-menus/menu-individual.jpg' },
  { name: 'Menú cachopo', image: '/images/group-menus/menu-cachopo.jpg' },
]

const aboutScenes = [
  {
    number: '01',
    eyebrow: 'Quiénes somos',
    title: 'Una idea de verano. Un lugar para volver.',
    description:
      'La Taberna Entretres nació en el verano de 2010 en Pozuelo de Alarcón. Desde entonces, seguimos disfrutando de la hostelería y haciendo de cada visita un buen momento.',
    image: '/images/about/nosotros1.jpg',
    alt: 'Fachada de la Taberna Entretres en Pozuelo de Alarcón',
    caption: 'Nuestra casa · Avenida de Europa, 23',
  },
  {
    number: '02',
    eyebrow: 'La terraza',
    title: 'Un rincón al aire libre para quedarse.',
    description:
      'Nuestra terraza abre otra forma de disfrutar la taberna: una mesa fuera, buena compañía y espacio para celebrar juntos.',
    image: '/images/about/nosotros2.jpg',
    alt: 'Terraza exterior de la Taberna Entretres',
    caption: 'La terraza · Para disfrutar al aire libre',
  },
  {
    number: '03',
    eyebrow: 'El equipo',
    title: 'La experiencia se nota en cada encuentro.',
    description:
      'Somos un equipo con más de quince años de experiencia en hostelería. Renovamos platos y sumamos sabores para que siempre haya algo nuevo que probar.',
    image: '/images/about/nosotros3.jpg',
    alt: 'Equipo de la Taberna Entretres reunido en el local',
    caption: 'El equipo · Más de 15 años en hostelería',
  },
]

const moments = [
  {
    number: '01',
    eyebrow: 'A cualquier hora',
    title: 'El pincho que no esperabas.',
    description:
      'Los pinchos de Carlitos aparecen por sorpresa: una excusa estupenda para alargar la charla y pedir otra ronda.',
    image: 'photo-1517248135467-4c7edcad34c4',
    alt: 'Una mesa preparada para compartir en un restaurante',
    className: 'moment--pinchos',
  },
  {
    number: '02',
    eyebrow: 'Cada martes',
    title: 'Martes con sabor a pizza.',
    description:
      'Pizzas caseras hechas por Miguelón. Un plan sencillo, recién salido del horno y difícil de dejar para otro día.',
    image: 'photo-1579751626657-72bc17010498',
    alt: 'Pizza recién horneada lista para compartir',
    className: 'moment--pizza',
  },
  {
    number: '03',
    eyebrow: 'Días de partido',
    title: 'La emoción se vive en compañía.',
    description:
      'La Liga, Champions, UEFA y otros deportes: fútbol, tenis o basket con algo rico en la mesa y ambiente de taberna.',
    image: 'photo-1522778119026-d647f0596c20',
    alt: 'Campo de fútbol iluminado durante un partido',
    className: 'moment--deporte',
  },
]

const eventTypes = [
  'Celebraciones familiares',
  'Catering y organización de eventos',
  'Comidas y cenas de empresa',
  'Quedadas de trabajo',
  'Congresos y charlas',
]

function photoUrl(id, width = 1100) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pageRef = useRef(null)
  const aboutRef = useRef(null)
  const aboutPinRef = useRef(null)
  const momentsRef = useRef(null)
  const momentsTrackRef = useRef(null)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return undefined

    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add(
        {
          desktop: '(min-width: 761px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        ({ conditions }) => {
          if (conditions.reduceMotion) return undefined

          gsap.from('.hero-copy > *', {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.11,
            ease: 'power3.out',
            delay: 0.16,
          })

          gsap.utils.toArray('.reveal').forEach((element) => {
            gsap.from(element, {
              y: 34,
              opacity: 0,
              duration: 0.75,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 84%',
                once: true,
              },
            })
          })

          const aboutElements = gsap.utils.toArray('.about-scene', page)
          if (!conditions.desktop) {
            aboutElements.forEach((element) => {
              gsap.from(element, {
                y: 36,
                opacity: 0,
                duration: 0.85,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: element,
                  start: 'top 82%',
                  once: true,
                },
              })
            })
            return undefined
          }

          const pinnedAnimations = []

          if (momentsRef.current && momentsTrackRef.current) {
            const track = momentsTrackRef.current
            const horizontalScroll = gsap.to(track, {
              x: () => -(track.scrollWidth - window.innerWidth),
              ease: 'none',
              scrollTrigger: {
                trigger: momentsRef.current,
                start: 'top top',
                end: () => `+=${track.scrollWidth - window.innerWidth}`,
                scrub: 0.8,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })

            pinnedAnimations.push(horizontalScroll)
          }

          if (aboutRef.current && aboutPinRef.current && aboutElements.length > 0) {
            gsap.set(aboutElements.slice(1), { xPercent: -100 })

            const aboutTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: aboutRef.current,
                pin: aboutPinRef.current,
                start: 'top top',
                end: () => `+=${window.innerHeight * (aboutElements.length - 1)}`,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })

            aboutElements.slice(0, -1).forEach((scene, index) => {
              aboutTimeline
                .to(scene, { xPercent: 100, duration: 1, ease: 'none' }, index)
                .to(aboutElements[index + 1], { xPercent: 0, duration: 1, ease: 'none' }, index)
            })

            const aboutProgress = page.querySelector('.about-progress-fill')
            if (aboutProgress) {
              aboutTimeline.fromTo(
                aboutProgress,
                { scaleX: 0 },
                { scaleX: 1, duration: aboutElements.length - 1, ease: 'none' },
                0,
              )
            }

            pinnedAnimations.push(aboutTimeline)
          }

          return () => {
            pinnedAnimations.forEach((animation) => {
              animation.scrollTrigger?.kill()
              animation.kill()
            })
          }
        },
      )
    }, page)

    return () => {
      context.revert()
      media.revert()
    }
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="site-shell" ref={pageRef}>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <header className="site-header">
        <a className="wordmark" href="#inicio" onClick={closeMenu} aria-label="Entretrés, inicio">
          entre<span>trés</span>
          <span className="wordmark-dot" aria-hidden="true">
            .
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
          <span className={`menu-toggle-icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>

        <nav
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Navegación principal"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="tel:+34911398078" onClick={closeMenu}>
            Reserva mesa <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={photoUrl('photo-1517248135467-4c7edcad34c4', 2000)}
            alt=""
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="hero-kicker">
              <span className="kicker-line" />
              Taberna de barrio · Pozuelo de Alarcón
            </p>
            <h1 id="hero-title">
              Aquí siempre
              <br />
              hay sitio para <em>uno más.</em>
            </h1>
            <p className="hero-description">
              Cocina para compartir, cerveza fría, terraza para quedarse y más
              de quince años reuniendo a la gente alrededor de la mesa.
            </p>
            <div className="hero-actions">
              <a className="button button--accent" href="#carta">
                Descubre la carta <span aria-hidden="true">↓</span>
              </a>
              <a className="button button--text" href="tel:+34911398078">
                Llama y reserva <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="hero-side-note" aria-hidden="true">
            Avenida de Europa, 23 <span>·</span> Desde 2010
          </div>
          <a className="scroll-cue" href="#momentos-heading" aria-label="Desplazarse a la sección Pequeñas tradiciones">
            <span>Desliza para descubrir</span>
            <span className="scroll-cue-line" />
          </a>
        </section>

        <section className="moments-intro section-pad reveal" id="momentos-heading">
          <p className="eyebrow"><span>02</span> Pequeñas tradiciones</p>
          <h2>Hay días que saben mejor <em>en Entretrés.</em></h2>
          <p>Un martes cualquiera, un gol en el último minuto o ese pincho que llega por sorpresa.</p>
        </section>

        <section className="moments-pinned" id="momentos" ref={momentsRef} aria-label="Planes de la taberna">
          <div className="moments-track" ref={momentsTrackRef}>
            {moments.map((moment) => (
              <article className={`moment ${moment.className}`} key={moment.number}>
                <img src={photoUrl(moment.image, 1700)} alt={moment.alt} />
                <div className="moment-shade" />
                <div className="moment-copy">
                  <p className="moment-index">{moment.number} <span>/ 03</span></p>
                  <p className="moment-eyebrow">{moment.eyebrow}</p>
                  <h3>{moment.title}</h3>
                  <p className="moment-description">{moment.description}</p>
                </div>
                <span className="moment-bottom-note">Taberna Entretres · Pozuelo</span>
              </article>
            ))}
          </div>
          <div className="moments-progress" aria-hidden="true">
            <span />
          </div>
        </section>

        <section className="menu-section section-pad" id="carta" aria-labelledby="menu-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span>03</span> Algo para cada antojo</p>
              <h2 id="menu-title">La carta, <em>al centro.</em></h2>
            </div>
            <p>
              Ensaladas, raciones, pizzas y mucho más. Elige, pide y que empiece
              la conversación.
            </p>
          </div>

          <div className="menu-grid">
            {menuCategories.map((category, index) => (
              <a
                className={`menu-card menu-card--${index + 1} reveal`}
                href={category.detail}
                key={category.name}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ampliar la carta de ${category.name}`}
              >
                <span className="menu-card-image">
                  <img src={category.image} alt="" loading="lazy" />
                </span>
                <span className="menu-card-label">
                  <span>{category.name}</span>
                  <span className="round-arrow" aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
          <p className="menu-note">
            Pulsa una categoría para abrir su carta completa y consultar platos y precios.
          </p>
        </section>

        <section className="group-section section-pad" id="menus-especiales" aria-labelledby="group-title">
          <div className="group-intro reveal">
            <p className="eyebrow"><span>04</span> Para celebrar juntos</p>
            <h2 id="group-title">Los buenos planes <em>se comparten.</em></h2>
            <p>
              Menús especiales para reuniones, celebraciones y comidas en grupo.
              Elige el formato que encaje con tu ocasión.
            </p>
          </div>
          <div className="group-grid">
            {groupMenus.map((menu, index) => (
              <a
                className={`group-card reveal group-card--${index + 1}`}
                href={menu.image}
                key={menu.name}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ampliar ${menu.name}`}
              >
                <div className="group-card-image">
                  <img src={menu.image} alt="" loading="lazy" />
                </div>
                <div className="group-card-title">
                  <h3>{menu.name}</h3>
                  <span className="round-arrow" aria-hidden="true">↗</span>
                </div>
                <span className="group-card-link">Abrir menú completo</span>
              </a>
            ))}
          </div>
          <aside className="reservation-note reveal">
            <span className="reservation-note-icon" aria-hidden="true">i</span>
            <p>
              La web actual indica una reserva anticipada de <strong>5 € por
              comensal</strong> para los menús especiales, no reembolsable si
              hay ausencias de última hora. Confirma las condiciones al reservar.
            </p>
          </aside>
        </section>

        <section className="events-section section-pad" id="celebraciones" aria-labelledby="events-title">
          <div className="events-image reveal">
            <img
              src={photoUrl('photo-1511795409834-ef04bbd61622', 1200)}
              alt="Mesa preparada para una celebración"
              loading="lazy"
            />
            <span className="events-image-caption">Un sitio para juntarse</span>
          </div>
          <div className="events-copy reveal">
            <p className="eyebrow"><span>05</span> Eventos a tu manera</p>
            <h2 id="events-title">Tú pones el motivo. <em>Nosotros la mesa.</em></h2>
            <p>
              Celebra dentro o al aire libre en nuestra terraza. Cuéntanos qué
              tienes en mente y hablamos de cómo organizarlo.
            </p>
            <ul className="event-list">
              {eventTypes.map((event) => (
                <li key={event}><span aria-hidden="true">+</span>{event}</li>
              ))}
            </ul>
            <a className="button button--dark" href="mailto:taberna.entretres@gmail.com?subject=Consulta%20sobre%20eventos">
              Hablemos de tu evento <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="about" id="taberna" ref={aboutRef} aria-labelledby="about-title">
          <div className="about-pin-stage" ref={aboutPinRef}>
            <div className="about-scenes">
              {aboutScenes.map((scene) => (
                <article
                  className="about-scene"
                  key={scene.number}
                  aria-labelledby={scene.number === '01' ? 'about-title' : `about-scene-${scene.number}`}
                >
                  <div className="about-scene-copy">
                    <span className="about-scene-number" aria-hidden="true">{scene.number}</span>
                    <p className="eyebrow"><span>{scene.number}</span> {scene.eyebrow}</p>
                    <h2 id={scene.number === '01' ? 'about-title' : `about-scene-${scene.number}`}>
                      {scene.title}
                    </h2>
                    <p>{scene.description}</p>
                  </div>
                  <figure className="about-scene-photo">
                    <img src={scene.image} alt={scene.alt} loading="eager" />
                    <figcaption>{scene.caption}</figcaption>
                    {scene.number === '03' && (
                      <span className="photo-stamp" aria-hidden="true">
                        <strong>15+</strong>
                        <span>años en hostelería</span>
                      </span>
                    )}
                  </figure>
                </article>
              ))}
            </div>
            <div className="about-progress" aria-hidden="true">
              <span className="about-progress-fill" />
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contacto" aria-labelledby="contact-title">
          <div className="contact-heading reveal">
            <p className="eyebrow"><span>06</span> Nos vemos en Pozuelo</p>
            <h2 id="contact-title">La próxima ronda <em>corre de tu cuenta.</em></h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card reveal">
              <span className="contact-label">Ven a visitarnos</span>
              <address>
                Avenida de Europa, 23
                <br />
                28224 · Pozuelo de Alarcón
                <br />
                Madrid
              </address>
              <a
                className="text-link text-link--light"
                href="https://maps.google.com/?q=Avenida+de+Europa+23,+28224+Pozuelo+de+Alarc%C3%B3n,+Madrid"
                target="_blank"
                rel="noreferrer"
              >
                Cómo llegar <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-card reveal">
              <span className="contact-label">Llámanos o escríbenos</span>
              <a className="contact-big-link" href="tel:+34911398078">911 398 078</a>
              <a className="contact-email" href="mailto:taberna.entretres@gmail.com">
                taberna.entretres@gmail.com
              </a>
            </div>
            <div className="contact-card contact-card--social reveal">
              <span className="contact-label">Síguenos</span>
              <a href="https://www.facebook.com/taberna.entretres" target="_blank" rel="noreferrer">
                Facebook <span aria-hidden="true">↗</span>
              </a>
              <a href="https://www.instagram.com/taberna.entretres/?hl=es" target="_blank" rel="noreferrer">
                Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <a className="contact-final-cta" href="tel:+34911398078">
            ¿Reservamos? <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#inicio">
          entre<span>trés</span><span className="wordmark-dot" aria-hidden="true">.</span>
        </a>
        <p>Una taberna en Pozuelo de Alarcón, desde el verano de 2010.</p>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </div>
  )
}

export default App
