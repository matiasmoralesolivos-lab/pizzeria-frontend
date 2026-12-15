
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    total,
    clearCart,
  } = useContext(CartContext);

  const { token } = useContext(UserContext);

  const [successOrder, setSuccessOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCheckout = async () => {
    if (!cart.length || loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/checkouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map((pizza) => ({
            id: pizza.id.toLowerCase(),
            quantity: pizza.count,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo realizar el pedido");
      }

      setSuccessOrder(data.order);
      clearCart();
    } catch (error) {
      console.error("Checkout error:", error);
      setErrorMessage(error.message || "Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <h2>Detalles del pedido</h2>

      {successOrder ? (
        <div className="alert alert-success mt-3">
          <h4>¡Pedido realizado con éxito!</h4>
          <p>Número de pedido: {successOrder.id}</p>
          <p>
            Total confirmado: $
            {successOrder.total.toLocaleString("es-CL")}
          </p>
        </div>
      ) : (
        <>
          {cart.length === 0 ? (
            <p>Tu carrito está vacío.</p>
          ) : (
            cart.map((pizza) => (
              <div
                key={pizza.id}
                className="d-flex align-items-center justify-content-between mb-3"
              >
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={pizza.img}
                    alt={pizza.name}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                  <span className="text-capitalize">{pizza.name}</span>
                </div>

                <span>${pizza.price.toLocaleString("es-CL")}</span>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => decreaseQuantity(pizza.id)}
                  >
                    -
                  </button>

                  <span>{pizza.count}</span>

                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => increaseQuantity(pizza.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}

          <h3 className="mt-4">
            Total: ${total.toLocaleString("es-CL")}
          </h3>

          {!token && <p>Inicia sesión para realizar tu pedido.</p>}

          <button
            className="btn btn-dark mt-3"
            disabled={!token || cart.length === 0 || loading}
            onClick={handleCheckout}
          >
            {loading ? "Procesando pedido..." : "Confirmar pedido"}
          </button>

          {errorMessage && (
            <div className="alert alert-danger mt-3">
              {errorMessage}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;
