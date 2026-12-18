
import { UserContext } from "../context/UserContext";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { token, logout } = useContext(UserContext);
  const { total } = useContext(CartContext);

  return (
    <nav className="main-navbar">
      <div className="navbar-inner">

        {/* MARCA */}
        <Link to="/" className="brand">
          <span className="brand-symbol">✦</span>
          <span className="brand-name">
            Pizza <span>di Legno</span>
          </span>
        </Link>

        {/* NAVEGACIÓN */}
        <div className="nav-links">
          <NavLink to="/" end>
            Menú
          </NavLink>

          <NavLink to="/bebidas">
            Bebidas
          </NavLink>
        </div>

        {/* ACCIONES */}
        <div className="nav-actions">
          {token ? (
            <>
              <Link to="/profile" className="nav-account">
                Mi cuenta
              </Link>

              <button
                className="nav-account"
                onClick={logout}
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-account">
                Ingresar
              </Link>

              <Link to="/register" className="nav-register">
                Crear cuenta
              </Link>
            </>
          )}

          <Link to="/cart" className="nav-cart">
            <span>Carrito</span>
            <span className="cart-total">
              ${total.toLocaleString("es-CL")}
            </span>
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
