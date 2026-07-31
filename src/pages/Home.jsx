import Hero from "../components/Hero";

function Home() {
  return (
    <main>
      <Hero />

      <section className="catalogo">
        <h2>Películas y series destacadas</h2>

        <div className="cards">
          <article className="card">
            <h3>Aventura espacial</h3>
            <p>Película</p>
            <p>Una aventura por lugares desconocidos.</p>
          </article>

          <article className="card">
            <h3>Misterios de la ciudad</h3>
            <p>Serie</p>
            <p>Una historia llena de misterios y secretos.</p>
          </article>

          <article className="card">
            <h3>El último viaje</h3>
            <p>Película</p>
            <p>Un viaje que cambiará la vida de sus protagonistas.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;