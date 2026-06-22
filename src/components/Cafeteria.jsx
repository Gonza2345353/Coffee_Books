import Tarjetas from "./Tarjetas";
import producto from "../assets/producto.png"
const coffees = [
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
export default function Cafeteria() {
    return (
        <div className="cafeteria">

            <aside >
                <div className="aside_coffe">
                    <div className="subtitulo-cards-coffe">
                        <h2>Coofees</h2>
                    </div>

                    <div className="opciones-coffe">
                        <label>Categorías</label>
                        <select>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                        </select>
                    </div>

                    <div className="opciones-coffe">
                        <label>Rango de precio</label>
                        <select>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                        </select>
                    </div>


                    <div className="opciones-coffe">
                        <label>Suavidad</label>
                        <select>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                        </select>
                    </div>

                    <div className="opciones-coffe">
                        <label>lugar donde proviene</label>
                        <select>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                        </select>
                    </div>

                    <div className="opciones-coffe">
                        <label>promos</label>
                        <select>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                            <option>Opción</option>
                        </select>
                    </div>
                </div>
            </aside>

            <div className="cards">
                {coffees.map((item) =>
                    <Tarjetas
                        key={item.id}
                        imagen={item.imagen}
                        titulo={item.titulo}
                        descuento={item.descuento}
                        precio={item.precio}
                    />
                )}
            </div>
        </div>
    );
}

