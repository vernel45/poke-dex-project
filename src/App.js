import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PokemonList from "./components/PokemonList";
import Pokemon from "./pages/Pokemon";
import PokemonDetails from "./pages/PokemonDetails";

const App = () => {
  return (
    <Router>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/pokemon" element={<PokemonList />} />
         <Route path="/pokemon/:id" element={<PokemonDetails />} />
      </Routes>

      <Footer />
    </Router>
  );
};

export default App;
