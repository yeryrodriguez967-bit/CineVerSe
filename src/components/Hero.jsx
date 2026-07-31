import portada from "../assets/salacine.jpg";

function Hero() {
  const titulo = "Descubre tu próxima historia";

  return (
    <section className="hero">
      <div className="hero-content">
        <img src={portada} alt="Sala de cine" className="hero-image" />

        <h2>{titulo}</h2>

        <p>
          Explora películas y series y encuentra algo nuevo para disfrutar.
        </p>

        <button>Ver catálogo</button>
      </div>
    </section>
  );
}

export default Hero;