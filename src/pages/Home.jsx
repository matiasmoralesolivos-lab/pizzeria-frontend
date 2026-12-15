
import { useEffect, useState } from "react";
import CardPizza from "../components/CardPizza";
import { pizzas as localPizzas } from "../pizzas";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Home = () => {
  const [pizzas, setPizzas] = useState(localPizzas);
  const [usingLocal, setUsingLocal] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPizzas = async () => {
      try {
        const response = await fetch(`${API_URL}/api/pizzas`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("No se pudo obtener el catálogo");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Respuesta inválida del servidor");
        }

        setPizzas(data);
        setUsingLocal(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Se mantiene el catálogo local:", error);
          setUsingLocal(true);
        }
      }
    };

    fetchPizzas();

    return () => controller.abort();
  }, []);

  return (
    <div className="container mt-4">
      {usingLocal && (
        <p className="text-muted small">
          Mostrando catálogo disponible. Comprobando actualización...
        </p>
      )}

      <div className="row">
        {pizzas.map((pizza) => (
          <div
            key={pizza.id}
            className="col-12 col-sm-6 col-md-4 mb-4"
          >
            <CardPizza pizza={pizza} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
