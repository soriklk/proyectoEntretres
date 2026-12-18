import './App.css'

const stack = ['React 19', 'Vite 8', 'JavaScript']

function App() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Entre Tres, inicio">
          <span className="brand-mark" aria-hidden="true">
            3
          </span>
          <span>entre tres</span>
        </a>
        <span className="topbar-note">Tu próximo proyecto empieza aquí</span>
      </header>

      <section className="welcome" aria-labelledby="welcome-title">
        <div className="welcome-copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Proyecto preparado
          </p>
          <h1 id="welcome-title">
            Una buena idea
            <br />
            merece un <span>buen comienzo.</span>
          </h1>
          <p className="intro">
            Ya tienes la base lista. Ahora puedes convertir Entre Tres en lo
            que tienes en mente.
          </p>
          <a className="start-link" href="https://react.dev/learn" target="_blank" rel="noreferrer">
            Empieza a construir <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-card">
            <span className="art-number">03</span>
            <span className="art-caption">ideas en movimiento</span>
          </div>
          <span className="spark spark-one">✳</span>
          <span className="spark spark-two">✳</span>
        </div>
      </section>

      <footer className="footer">
        <p>Hecho para empezar con buen pie.</p>
        <ul className="stack-list" aria-label="Tecnologías del proyecto">
          {stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </footer>
    </main>
  )
}

export default App
