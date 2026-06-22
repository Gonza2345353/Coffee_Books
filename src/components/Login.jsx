
export default function Login() {
    return (
        <div className="login">
            <h2>Iniciar Sesión</h2> 
            <form className="login-form">
                <label htmlFor="email">Correo Electrónico:</label>
                <input type="email" id="email" name="email" required />
                <label htmlFor="password">Contraseña:</label>
                <input type="password" id="password" name="password" required />
                <button type="submit">Ingresar</button>
            </form> 
            <p className="login-register">¿No tienes una cuenta? <a href="/register">Regístrate aquí</a></p>
        </div>
    );
}