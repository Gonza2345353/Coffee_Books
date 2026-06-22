import producto from "../assets/producto.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from 'react-bootstrap/Carousel';
import Tarjetas from './Tarjetas';
const libros = [
    {
        id: 1,
        titulo: "El Principito - Antoine de Saint-Exupéry",
        precio: 24900,
        descuento: "Descuento del 10%",
        imagen: producto
    },
    {
        id: 2,
        titulo: "1984 - George Orwell Correll",
        precio: 31900,
        descuento: "Descuento del 15%",
        imagen: producto
    },
    {
        id: 3,
        titulo: "Cien años de soledad - G. G. Márquez",
        precio: 45900,
        descuento: "Descuento del 5%",
        imagen: producto
    },
    {
        id: 4,
        titulo: "Don Quijote - M. de Cervantes",
        precio: 52900,
        descuento: "Descuento del 10%",
        imagen: producto
    },
    {
        id: 5,
        titulo: "Crimen y Castigo - F. Dostoievski",
        precio: 38900,
        descuento: "Descuento del 20%",
        imagen: producto
    },
    {
        id: 6,
        titulo: "La Odisea - Homero hadmon Richard",
        precio: 27900,
        descuento: "Descuento del 10%",
        imagen: producto
    },
    {
        id: 7,
        titulo: "Orgullo y Prejuicio - Jane Austen",
        precio: 29900,
        descuento: "Descuento del 5%",
        imagen: producto
    },
    {
        id: 8,
        titulo: "Moby Dick - H. Melville",
        precio: 34900,
        descuento: "Descuento del 15%",
        imagen: producto
    },
    {
        id: 9,
        titulo: "Fahrenheit 451 - Ray Bradbury",
        precio: 26900,
        descuento: "Descuento del 10%",
        imagen: producto
    },
];
export default function Detalles_producto() {
    return (
        <div className="detalle-producto">

            <div className="producto-principal">

                <div className="producto-imagen">
                    <img src={producto} alt="Producto" />
                </div>

                <div className="producto-info-detalles">

                    <h2>
                        Combo 2 packs café en grano (500gr) + Tote Bag Macchiato
                    </h2>

                    <h3>$47.900,00</h3>

                    <p className="precio-anterior">
                        $59.900,00
                    </p>

                    <p className="ahorro">
                        Ahorrás un 19% de $11.921,53
                    </p>

                    <p className="promocion">
                        10% de descuento pagando con
                        transferencia o débito bancario
                    </p>

                    <div className="comprar">

                        <div className="cantidad">
                            <button>-</button>
                            <span>1</span>
                            <button>+</button>
                        </div>

                        <button className="btn-carrito">
                            Agregar al carro
                        </button>

                    </div>

                    <div className="descripcion">
                        <p>Descripción:</p>

                        <ul>
                            <li>250gr Café Italiano Macchiato</li>
                            <li>250gr Café Brasil Trêscorações</li>
                            <li>1 Tote Bag Espresso</li>
                        </ul>
                    </div>

                </div>

            </div>

            <div className="sugerencias">

                <h3>Otras sugerencias</h3>

                <div className="contenedor-sugerencias">
                    <Carousel indicators={false}>
                        <Carousel.Item>
                            <div className="slide-productos">
                                {libros.slice(0, 3).map(item => (
                                    <Tarjetas
                                        key={item.id}
                                        imagen={item.imagen}
                                        titulo={item.titulo}
                                        descuento={item.descuento}
                                        precio={item.precio}
                                    />
                                ))}
                            </div>
                        </Carousel.Item>

                        <Carousel.Item>
                            <div className="slide-productos">
                                {libros.slice(3, 6).map(item => (
                                    <Tarjetas
                                        key={item.id}
                                        imagen={item.imagen}
                                        titulo={item.titulo}
                                        descuento={item.descuento}
                                        precio={item.precio}
                                    />
                                ))}
                            </div>
                        </Carousel.Item>
                    </Carousel>

                </div>

            </div>

        </div>
    );
}