import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";

const Nav = () => {

  function openMenu() {
    document.body.classList.add("menu--open");
  }

  function closeMenu() {
    document.body.classList.remove("menu--open");
  }

  return (
    <nav>
      <div className="nav__container">

        <Link to="/">
          <img
            src={Logo}
            alt="Pokédex Logo"
            className="logo"
          />
        </Link>

        <ul className="nav__links">

          <li className="nav__list">
            <Link to="/" className="nav__link">
              Home
            </Link>
          </li>

          <li className="nav__list">
            <Link to="/pokemon" className="nav__link">
              Explore Pokémon
            </Link>
          </li>

        </ul>

        <button
          className="btn__menu"
          onClick={openMenu}>
          <FontAwesomeIcon icon={faBars} />
        </button>

        <div className="menu__backdrop">

          <button
            className="btn__menu btn__menu--close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>

          <ul className="menu__links">

            <li className="menu__list">
              <Link
                to="/"
                className="menu__link"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            <li className="menu__list">
              <Link
                to="/pokemon"
                className="menu__link"
                onClick={closeMenu}
              >
                Explore Pokémon
              </Link>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Nav;