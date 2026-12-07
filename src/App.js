import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PokemonList from "./pages/PokemonList";


const App = () => {
  return (
    <Router>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/pokemon" element={<PokemonList />} />
      </Routes>

      <Footer />
    </Router>
  );
};

export default App;
