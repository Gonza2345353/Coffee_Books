import Tarjetas from "./Tarjetas";
import Banner from "./Banner";
import imagen_resenas from '../assets/imagen_resenas.png'
import producto from "../assets/producto.png"
import { Link } from "wouter";
import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from 'react-bootstrap/Carousel';
import img_carrusel from "../assets/img-carrusel.png"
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
export default function Home() {
  return (
    <div className="Home">
      <Banner />
      <div className="container-home">
        <p style={{color: "brown"}} >.</p>
        <div className="Subtitulo-1">
          <p>¡¡ Disfruta del mejor cafe importado !!,  y encarga al por mayor con un 10% de descuento en tu primera compra</p>
        </div>

        <div className="container-resenas">

          <div>
            <img id="imagen_resenas" src={imagen_resenas} alt="Imgdereseñas" />
          </div>
          <div className="Tarjetas-comentarios">
            <div className="Tarjeta-resena">
              <p className="">Diego R</p>
              <p className="">asdfjalskdjflaskdjflaksdfjañsdf</p>
              <p className="">⭐⭐⭐⭐⭐</p>
            </div>
            <div className="Tarjeta-resena">
              <p className="">Diego R</p>
              <p className="">asdfjalskdjflaskdjflaksdfjañsdf</p>
              <p className="">⭐⭐⭐⭐⭐</p>
            </div>
            <div className="Tarjeta-resena">
              <p className="">Diego R</p>
              <p className="">asdfjalskdjflaskdjflaksdfjañsdf</p>
              <p className="">⭐⭐⭐⭐⭐</p>
            </div>
          </div>
        </div>
        <div className="Productos-destacados">
          <div className="line">
            <p>-----------------------------------------------------------------------------------------------------------</p>
          </div>
          <p className="Productos-destacados-subtitulo">Productos Destacados</p>
          <div className="Tarjetas-productos-destacados">
            {libros.slice(0, 4).map((item) =>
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

        <div className="contenedor-sugerencias">
          <h4 className="novedades_h4">Novedades</h4>
          <Carousel indicators={false}>
            <Carousel.Item>
              <div className="slide-productos">
                 <img className="img_carrusel_home"  src={img_carrusel} alt="" />
              </div>
            </Carousel.Item>
          </Carousel>

        </div>

      </div>
    </div>
  );
}

