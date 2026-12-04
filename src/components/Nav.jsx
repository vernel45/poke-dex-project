import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";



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
            src={logo}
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
            onClick={closeMenu}>
            <FontAwesomeIcon icon={faTimes} />
          </button>

          <div className="menu__links">

            <div className="menu__list">
              <Link
                to="/"
                className="menu__link"
                onClick={closeMenu}
              >
                Home
              </Link>
            </div>

            <div className="menu__list">
              <Link
                to="/pokemon"
                className="menu__link"
                onClick={closeMenu}
              >
                Explore Pokémon
              </Link>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;