
export const pizzas = [
  {
    id: "P001",
    name: "margherita",
    desc: "La clásica pizza napolitana, elaborada con salsa de tomate, mozzarella fior di latte, albahaca fresca y aceite de oliva.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWAV18o0yWsuy3kdYGTbX9f1nEXrSoPojmg&s",
    ingredients: ["tomate", "mozzarella fior di latte", "albahaca fresca", "aceite de oliva"],
    price: 5950,
  },
  {
    id: "P002",
    name: "marinara",
    desc: "Una de las pizzas napolitanas más antiguas y tradicionales. Destaca por su sencillez y combinación de tomate, ajo, orégano y aceite de oliva. No contiene queso.",
    img: "https://aperitivo.cl/wp-content/uploads/2025/08/pizza-espanola-stefano-nardini.jpg",
    ingredients: ["tomate", "ajo", "orégano", "aceite de oliva"],
    price: 5990,
  },
  {
    id: "P003",
    name: "napoli",
    desc: "Pizza de inspiración napolitana con una combinación intensa de tomate, mozzarella, anchoas, alcaparras y orégano.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmK6ww1uDVYpFyv8nBTJWHKqLZpYbiJloHjQ&s",
    ingredients: ["tomate", "mozzarella", "anchoas", "alcaparras", "orégano"],
    price: 7250,
  },
  {
    id: "P004",
    name: "prosciutto e funghi",
    desc: "Una combinación clásica italiana de mozzarella, jamón cocido y champiñones sobre una base de salsa de tomate.",
    img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/5D256C95-CEB8-4BAC-A299-59992B158F22/Derivates/ff1b9a83e0c28319aabaabac6c6f32906837d6fb.jpg",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones"],
    price: 8500,
  },
  {
    id: "P005",
    name: "quattro formaggi",
    desc: "Pizza de cuatro quesos italianos, con mozzarella, gorgonzola, fontina y provola. Cremosa e intensa, ideal para los amantes del queso.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6XDWfYhzNwXF3qv_ABcn5beCmlXx2IiXtQ&s",
    ingredients: ["mozzarella", "gorgonzola", "fontina", "provola"],
    price: 9590,
  },
  {
    id: "P006",
    name: "quattro stagioni",
    desc: "Una pizza tradicional italiana que representa las cuatro estaciones, combinando jamón cocido, champiñones, alcachofas y aceitunas.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdELA1QTzA0bzjRlNNKpmByVFVb0cQ1mIBjTVGNaW85DZal3HCSgp5yOA&s=10",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones", "alcachofas", "aceitunas"],
    price: 9990,
  },
  {
    id: "P007",
    name: "capricciosa",
    desc: "Una pizza clásica de las pizzerías italianas, con una combinación abundante de jamón cocido, champiñones, alcachofas, aceitunas y huevo.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmK6ww1uDVYpFyv8nBTJWHKqLZpYbiJloHjQ&s",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones", "alcachofas", "aceitunas", "huevo"],
    price: 10500,
  },
  {
    id: "P008",
    name: "ortolana",
    desc: "Una alternativa vegetariana de inspiración italiana, preparada con mozzarella y una selección de verduras como berenjena, zapallo italiano y pimientos.",
    img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/5D256C95-CEB8-4BAC-A299-59992B158F22/Derivates/ff1b9a83e0c28319aabaabac6c6f32906837d6fb.jpg",
    ingredients: ["tomate", "mozzarella", "berenjena", "zapallo italiano", "pimientos", "verduras de temporada"],
    price: 8990,
  },
];

// Simulación de un carrito de compras
export const pizzaCart = pizzas.map((pizza) => ({
  id: pizza.id,
  name: pizza.name,
  price: pizza.price,
  count: 1,
  img: pizza.img,
}));
