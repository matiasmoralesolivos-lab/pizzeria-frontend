
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";
import "../Bebidas.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Normalizar las categorías para presentarlas al usuario.
const getCategoryLabel = (category) => {
  const normalized = category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (normalized.includes("jugo")) return "Jugos naturales";
  if (normalized.includes("cerveza")) return "Cervezas artesanales";
  if (normalized.includes("cocktail") || normalized.includes("coctel")) {
    return "Cócteles";
  }

  return category;
};

const Bebidas = () => {
  const [beverages, setBeverages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const { addToCart } = useContext(CartContext);
  const { token } = useContext(UserContext);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBeverages = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}/api/beverages`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("No se pudo obtener el catálogo de bebidas");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Respuesta inválida del servidor");
        }

        setBeverages(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error al cargar bebidas:", error);
          setError("No pudimos cargar las bebidas. Inténtalo nuevamente.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBeverages();

    return () => controller.abort();
  }, [retry]);

  // Agrupar bebidas por categoría.
  const groupedBeverages = beverages.reduce((groups, beverage) => {
    const category = beverage.category;

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(beverage);

    return groups;
  }, {});

  const categories = Object.keys(groupedBeverages).sort((a, b) => {
    const order = ["jugo", "cerveza", "cocktail", "coctel"];

    const getOrder = (category) => {
      const normalized = category.toLowerCase();

      return order.findIndex((item) => normalized.includes(item));
    };

    const orderA = getOrder(a);
    const orderB = getOrder(b);

    return (orderA === -1 ? 99 : orderA) - (orderB === -1 ? 99 : orderB);
  });

  return (
    <main className="beverages-page">
      <header className="beverages-header">
        <p className="beverages-eyebrow">PIZZA DI LEGNO</p>
        <h1>Bebidas</h1>
        <p>Una selección para acompañar nuestra cocina.</p>
      </header>

      {loading && (
        <p className="beverages-message">
          Cargando nuestra carta de bebidas...
        </p>
      )}

      {error && (
        <div className="beverages-message">
          <p>{error}</p>
          <button
            className="beverage-buy-button"
            onClick={() => setRetry((previous) => previous + 1)}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && beverages.length === 0 && (
        <p className="beverages-message">
          No hay bebidas disponibles en este momento.
        </p>
      )}

      {!loading &&
        !error &&
        categories.map((category) => (
          <section className="beverage-category" key={category}>
            <h2>{getCategoryLabel(category)}</h2>

            <div className="row beverage-grid">
              {groupedBeverages[category].map((beverage) => (
                <div
                  className="col-12 col-sm-6 col-lg-3 mb-4 beverage-column"
                  key={beverage.id}
                >
                  <article className="beverage-card">

                    {/* Identidad visual LEGNO / BEVANDE */}
                    <div className="beverage-brand-panel">
                      <h3 className="beverage-brand-name">LEGNO</h3>

                      <span className="beverage-brand-subtitle">
                        B E V A N D E
                      </span>

                      <span className="beverage-brand-line"></span>

                      <span className="beverage-brand-caption">
                        SELECCIÓN DE LA CASA
                      </span>
                    </div>

                    {/* Información de la bebida */}
                    <div className="beverage-card-body">
                      <h3 className="beverage-card-title">
                        {beverage.name}
                      </h3>

                      <p className="beverage-card-description">
                        {beverage.desc}
                      </p>

                      <div className="beverage-card-footer">
                        <span className="beverage-price">
                          ${Number(beverage.price).toLocaleString("es-CL")}
                        </span>

                        {token && (
                          <button
                            className="beverage-buy-button"
                            onClick={() =>
                              addToCart({
                                ...beverage,
                                type: "beverage",
                              })
                            }
                          >
                            Añadir al carrito
                          </button>
                        )}
                      </div>
                    </div>

                  </article>
                </div>
              ))}
            </div>
          </section>
        ))}
    </main>
  );
};

export default Bebidas;
