
export const pizzas = [
  {
    id: "p001",
    name: "margherita",
    desc: "Una de las grandes representantes de la tradición napolitana. Su nombre se asocia a la reina Margarita de Saboya y a una conocida historia de 1889, aunque la combinación que la caracteriza ya se preparaba antes de aquella visita real.",
    img: "https://images.pexels.com/photos/35760006/pexels-photo-35760006/free-photo-of-delicious-neapolitan-margherita-pizza-close-up.jpeg?auto=compress&dpr=1&h=750&w=1260",
    ingredients: ["tomate", "mozzarella fior di latte", "albahaca fresca", "aceite de oliva"],
    price: 5950,
  },
  {
    id: "p002",
    name: "marinara",
    desc: "Una de las variedades más antiguas de la pizza napolitana. Su nombre puede llevar a confusión: no se caracteriza por llevar productos del mar, sino que pertenece a la tradición de las pizzas sencillas y cotidianas de Nápoles.",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Pizza_marinara_%28Napoli%29.jpg",
    ingredients: ["tomate", "ajo", "orégano", "aceite de oliva"],
    price: 5990,
  },
  {
    id: "p003",
    name: "napoli",
    desc: "Una variedad de inspiración napolitana cuyo carácter está marcado por sabores intensos y salinos. Es una preparación que destaca por el contraste de sus sabores y su vínculo con la tradición de la cocina mediterránea.",
    img: "https://images.pexels.com/photos/27608959/pexels-photo-27608959/free-photo-of-pizza-napoli.jpeg?auto=compress&dpr=1&h=750&w=1260",
    ingredients: ["tomate", "mozzarella", "anchoas", "alcaparras", "orégano"],
    price: 7250,
  },
  {
    id: "p004",
    name: "prosciutto e funghi",
    desc: "Una combinación clásica de las pizzerías italianas. Representa ese estilo de pizza en el que ingredientes habituales de la cocina cotidiana se complementan para conseguir un resultado equilibrado y lleno de sabor.",
    img: "https://images.pexels.com/photos/15611221/pexels-photo-15611221.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones"],
    price: 8500,
  },
  {
    id: "p005",
    name: "quattro formaggi",
    desc: "Una variedad apreciada por los amantes del queso. No existe una única combinación universal: las recetas cambian según la región y la pizzería, permitiendo jugar con quesos de distintas intensidades, texturas y características.",
    img: "https://images.pexels.com/photos/35896154/pexels-photo-35896154.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: ["mozzarella", "gorgonzola", "fontina", "provola"],
    price: 9590,
  },
  {
    id: "p006",
    name: "quattro stagioni",
    desc: "Su nombre significa «cuatro estaciones». Tradicionalmente se presenta dividida en cuatro sectores, cada uno con una combinación distinta, evocando los cambios y la variedad de los productos a lo largo del año.",
    img: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Pizza%20Quattro%20Stagioni.jpg",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones", "alcachofas", "aceitunas"],
    price: 9990,
  },
  {
    id: "p007",
    name: "capricciosa",
    desc: "Una de las variedades clásicas de la tradición italiana. Su preparación combina distintos sabores y texturas, y se ha convertido en una presencia habitual en las cartas de las pizzerías italianas.",
    img: "https://images.pexels.com/photos/15878786/pexels-photo-15878786/free-photo-of-capricciosa-pizza-with-cheese-bacon-tomatoes-mushrooms-and-basil-italian-meal-baked-neapolitan-pizza-with-artichokes-served-on-wooden-board.jpeg?auto=compress&dpr=1&h=750&w=1260",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones", "alcachofas", "aceitunas"],
    price: 10500,
  },
  {
    id: "p008",
    name: "ortolana",
    desc: "Inspirada en la tradición italiana de aprovechar los productos de la huerta. Es una variedad especialmente versátil, en la que las verduras aportan colores, texturas y sabores diferentes según la temporada y la preparación.",
    img: "https://images.pexels.com/photos/17266858/pexels-photo-17266858.jpeg?auto=compress&cs=tinysrgb&w=1200",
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
