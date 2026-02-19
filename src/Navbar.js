function Navbar() {
  return (
    <nav className="navbar navbar-light bg-light border-bottom">
      <div className="container">

        {/* Left side – brand + links together */}
        <div className="d-flex align-items-center">
          <span className="navbar-brand mb-0 me-4">Navbar</span>

          <a className="nav-link d-inline me-3" href="#">
            SignIn
          </a>
          <a className="nav-link d-inline me-3" href="#">
            Mission
          </a>
          <a className="nav-link d-inline" href="#">
            About
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;



