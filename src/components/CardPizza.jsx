
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const CardPizza = ({ pizza }) => {
  const { addToCart } = useContext(CartContext);
  const { token } = useContext(UserContext);

  return (
    <article className="pizza-card">
      <div className="pizza-image-container">
        <img src={pizza.img} alt={`Pizza ${pizza.name}`} />
      </div>

      <div className="pizza-card-body">
        <h3 className="pizza-card-title">{pizza.name}</h3>

        <p className="pizza-card-description">{pizza.desc}</p>

        <p className="pizza-ingredients">
          {pizza.ingredients.join(" · ")}
        </p>

        <div className="pizza-card-footer">
          <span className="pizza-price">
            ${pizza.price.toLocaleString("es-CL")}
          </span>

          {token && (
            <button
              className="pizza-buy-button"
              onClick={() => addToCart({ ...pizza, type: "pizza" })}
            >
              Añadir al carrito
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default CardPizza;
