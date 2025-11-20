import logo from "../assets/logo-dark.svg";
import Button from "./Button";
import menu from "../assets/icon-hamburger.svg";
import close from "../assets/icon-close.svg";
import { useState } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <>
      {isMenuOpen && <div className="overlay" onClick={toggleMenu}></div>}
      <header>
        <section className="header-wrapper">
          <img src={logo} alt="digital bank logo" />
          <nav>
            <ul className={isMenuOpen ? "open" : ""}>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </nav>
          <Button />
          <button
            className={`menu-btn ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <img
              src={menu}
              alt="hamburger menu"
              className={`hamburger ${isMenuOpen ? "hide" : ""}`}
            />
            <img
              src={close}
              alt="close menu"
              className={`close ${isMenuOpen ? "show" : ""}`}
            />
          </button>
        </section>
      </header>
    </>
  );
}

export default Header;
