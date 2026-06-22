
export default function Carrito({cerrar}) {
    return (
        <div className="modal-carrito">

            <div className="modal-header">
                <h2>Carrito de compras</h2>
                <button onClick={cerrar} className="cerrar">✕</button>
            </div>

            <div className="producto-carrito">

                <img
                    src="../assets/producto.png"
                    alt="Producto"
                    className="producto-imagen-carrito"
                />

                <div className="producto-info">
                    <h3>
                        Combo 2 packs café en grano (500gr)
                        + Tote Bag macchiato
                    </h3>

                    <p className="precio">
                        Precio: $47.900,00
                    </p>

                    <button className="borrar">
                        Borrar
                    </button>
                </div>

            </div>

            <div className="resumen">
                <div className="fila">
                    <span>Sub total:</span>
                    <span>$47.900,00</span>
                </div>

                <div className="fila total">
                    <span>Total:</span>
                    <span>$47.900,00</span>
                </div>
            </div>

            <div className="acciones">
                <button className="btn-comprar">
                    Iniciar compra
                </button>

                <button className="btn-seguir">
                    Ver otros productos
                </button>
            </div>

        </div>
    );
}