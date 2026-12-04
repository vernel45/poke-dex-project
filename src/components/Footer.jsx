import React from 'react'
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";


const Footer = () => {
  
    return (
   <section id="footer">
      <div className="footer__container">

        <Link to="/">
          <img
            src={Logo}
            alt="Pokédex Logo"
            className="footer__logo"
          />
        </Link>

        <p className="footer__description">
          Explore the world of Pokémon, discover your favorites,
          and become the ultimate Pokémon Trainer!
        </p>

        <div className="footer__links">

          <div className="footer__list">
            <Link to="/" className="footer__link">
              Home
            </Link>
          </div>

          <div className="footer__list">
            <Link to="/pokemon" className="footer__link">
              Explore Pokémon
            </Link>
          </div>

        </div>

        <p className="footer__copyright">
          Copyright &copy; 2026 Pokédex
        </p>

        <p className="footer__disclaimer">
          An unofficial Pokémon fan project powered by PokéAPI.
        </p>

      </div>
    </section>
  );
};

export default Footer;
