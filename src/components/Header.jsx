import {Link} from "wouter";
import logo from "../assets/Logo.png";
import perfil from "../assets/img_perfil.png";
import lupa from "../assets/img_lupa.png";
import carrito from "../assets/img_carrito.png";
import { useState } from "react";
import Carrito  from "./Carrito";


export default function Header() {
    const [mostrarCarrito, setMostrarCarrito] = useState(false);
    return (
        <header className="header_container">

            <link rel="preconnect" href="https://fonts.googleapis.com"/>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
            <link href="https://fonts.googleapis.com/css2?family=Montserrat+Alternates:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet"></link>
            
            <div className = "header-top">
    
                <div className="header-logo">
                    <Link className="header-menu-item" href="/"><img src={logo} alt="Logo" className="logo" /></Link>
                </div>

                <nav className="header-nav">
                    <div className="header-boton-menu">
                      <ul className="header-menu">
                        <Link className="header-menu-item" href="/">Inicio</Link>
                        <Link className="header-menu-item" href="/Catalogo">Catálogo</Link>
                        <Link className="header-menu-item" href="/Cafeteria">Cafetería</Link>
                        <li className="header-menu-item">Contacto</li>
                      </ul>
                    </div>
                    <div className="header-boton-imagenes">
                      <ul className="header-imagenes">
                        <li className="header-imagenes-item"><img src={lupa} alt="Lupa" /></li>
                        <Link className="header-imagenes-item" href=""><img src={perfil} alt="Perfil" /></Link>
                        <li className="header-imagenes-item" onClick={() => setMostrarCarrito(!mostrarCarrito)} ><img src={carrito} alt="Carrito" /></li>
                        {mostrarCarrito && <Carrito cerrar={() => setMostrarCarrito(false)} />}
                      </ul>                    
                    </div>
                </nav>
            </div>
           
            <div className="header-promo">
                <p className="header-promo-text">Envíos gratis desde $50.000</p>
                <p className="header-promo-text">10% de descuento en tu primera compra</p>
                <p className="header-promo-text">Libros de todo tipo y a precios accesibles</p>
            </div>
        </header>
    );
}

