
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { pizzas as localPizzas } from "../pizzas";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Pizza = () => {
  const { id } = useParams();

  const localPizza = localPizzas.find(
    (item) => item.id.toLowerCase() === id.toLowerCase()
  );

  const [pizza, setPizza] = useState(localPizza || null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPizza = async () => {
      setPizza(localPizza || null);
      setError(false);

      try {
        const response = await fetch(
          `${API_URL}/api/pizzas/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No se pudo obtener la pizza");
        }

        const data = await response.json();
        setPizza(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error al actualizar la pizza:", error);

          if (!localPizza) {
            setError(true);
          }
        }
      }
    };

    fetchPizza();

    return () => controller.abort();
  }, [id]);

  if (error) {
    return <p className="text-center mt-5">No se encontró esta pizza.</p>;
  }

  if (!pizza) {
    return <p className="text-center mt-5">Cargando...</p>;
  }

  return (
    <div className="container mt-5">
      <div className="card mb-3 shadow">
        <div className="row g-0">
          <div className="col-md-6">
            <img
              src={pizza.img}
              className="img-fluid rounded-start h-100"
              alt={pizza.name}
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="col-md-6">
            <div className="card-body">
              <h2 className="card-title text-capitalize">
                {pizza.name}
              </h2>

              <p>{pizza.desc}</p>

              <h4>
                Precio: $
                {pizza.price.toLocaleString("es-CL")}
              </h4>

              <p className="mt-3">
                <strong>Ingredientes:</strong>
              </p>

              <ul>
                {pizza.ingredients.map((ingredient, index) => (
                  <li key={index}>🍕 {ingredient}</li>
                ))}
              </ul>

              <button className="btn btn-dark mt-3">
                Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
