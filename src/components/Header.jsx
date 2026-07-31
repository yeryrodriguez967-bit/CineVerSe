function Header() {
  const nombre = "CineVerse";

  return (
    <header className="header">
      <h1>{nombre}</h1>

      <nav>
        <a href="#">Inicio</a>
        <a href="#">Películas</a>
        <a href="#">Series</a>
      </nav>
    </header>
  );
}

export default Header;