import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="/" className="navbar__logo">
        Horizon Courts
      </a>
      <ul className="navbar__links">
        <li className="active__link">
          <a href="/">About Us</a>
        </li>
        <li>
          <a href="/">Services</a>
        </li>
        <li>
          <a href="/">Coaches</a>
        </li>
        <li>
          <a href="/">Event</a>
        </li>
        <li>
          <a href="/">Contacts</a>
        </li>
      </ul>
      <div className="navbar__cta">
        <button type="button">
          Book now<i className="ri-arrow-right-up-long-line"></i>
        </button>
      </div>
      <div className="navbar__burger">
        <button type="button" className="navbar__burger-trigger">
          <i className="ri-menu-3-line"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
