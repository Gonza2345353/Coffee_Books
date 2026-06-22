import { Link } from "wouter";
export default function Banner() {
    return (
        <div className="banner">
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
            <link href="https://fonts.googleapis.com/css2?family=Montserrat+Alternates:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet"></link>
            <h1 className="banner-titulo">Coffe & Books</h1>
            <p className="banner-descripcion">Un café, un libro y un momento para vos, en un espacio pensado para relajarte, inspirarte y perderte entre historias y aromas únicos.</p>
            <div className="banner-boton">
                <Link href="/Catalogo"><button className="banner-boton-Books">Books</button></Link>
                <Link href="/Cafeteria"><button className="banner-boton-Coffee">Coffee</button></Link>
            </div>
            <div className="banner-promo">
                <p className="banner-promo">📚+5.000 Libros</p>
                <p className="banner-promo">☕+20 Variedades de granos de cafe</p>
                <p className="banner-promo">⭐+1.000 clientes satisfechos</p>
            </div>
        </div>
    );
}

