import { useState } from 'react'
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import Catalogo from './components/Catalogo';
import Cafeteria from './components/Cafeteria';
import Home from './components/Home';
import Carrito from './components/Carrito';
import Detalles_producto from './components/Detalles_producto';
import './App.css';
import { Router, Route, Switch } from "wouter"

function App() {
  return (       
    <div className="App">
    <Router>
      <Header />
      <Switch>
        <Route path="/"><Home /></Route>
        <Route path="/Catalogo"><Catalogo /></Route>
        <Route path="/Cafeteria"><Cafeteria /></Route>
        <Route path="/Detalles_producto"><Detalles_producto /></Route>
      </Switch>
      <Footer />
    </Router>
    </div>
  )
}

export default App
