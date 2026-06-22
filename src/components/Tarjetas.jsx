
import {Link} from "wouter";

export default function Tarjetas({imagen, titulo, descuento, precio}) {  
    return (
        <div className="Tarjeta">
            <img src={imagen} alt="" className="Tarjeta-img"/>
            <div className="Tarjeta-info">
                <h3>{titulo}</h3>
                <p className="descuento">{descuento}</p>
                <p className="precio-">${precio}</p>
                
                <Link href = "/Detalles_producto" ><button className="btn-vermas">Ver mas</button></Link>
            </div>    
        </div>
    );
}   