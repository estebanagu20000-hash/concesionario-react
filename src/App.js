import React from 'react';
import './App.css'; // SOLO AQUÍ se importa CSS

import Header from './components/Header';
import NavBar from './components/NavBar';
import ListaClientes from './components/ListaClientes';
import ListaVehiculos from './components/ListaVehiculos';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <NavBar />
      <ListaClientes />
      <ListaVehiculos />
      <Footer />
    </div>
  );
}

export default App;
