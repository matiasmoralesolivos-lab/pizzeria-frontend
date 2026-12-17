
export const pizzas = [
  {
    id: "P001",
    name: "margherita",
    desc: "Una de las grandes representantes de la tradición napolitana. Su nombre se asocia a la reina Margarita de Saboya y a una conocida historia de 1889, aunque la combinación que la caracteriza ya se preparaba antes de aquella visita real.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWAV18o0yWsuy3kdYGTbX9f1nEXrSoPojmg&s",
    ingredients: ["tomate", "mozzarella fior di latte", "albahaca fresca", "aceite de oliva"],
    price: 5950,
  },
  {
    id: "P002",
    name: "marinara",
    desc: "Una de las variedades más antiguas de la pizza napolitana. Su nombre puede llevar a confusión: no se caracteriza por llevar productos del mar, sino que pertenece a la tradición de las pizzas sencillas y cotidianas de Nápoles.",
    img: "https://aperitivo.cl/wp-content/uploads/2025/08/pizza-espanola-stefano-nardini.jpg",
    ingredients: ["tomate", "ajo", "orégano", "aceite de oliva"],
    price: 5990,
  },
  {
    id: "P003",
    name: "napoli",
    desc: "Una variedad de inspiración napolitana cuyo carácter está marcado por sabores intensos y salinos. Es una preparación que destaca por el contraste de sus sabores y su vínculo con la tradición de la cocina mediterránea.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmK6ww1uDVYpFyv8nBTJWHKqLZpYbiJloHjQ&s",
    ingredients: ["tomate", "mozzarella", "anchoas", "alcaparras", "orégano"],
    price: 7250,
  },
  {
    id: "P004",
    name: "prosciutto e funghi",
    desc: "Una combinación clásica de las pizzerías italianas. Representa ese estilo de pizza en el que ingredientes habituales de la cocina cotidiana se complementan para conseguir un resultado equilibrado y lleno de sabor.",
    img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/5D256C95-CEB8-4BAC-A299-59992B158F22/Derivates/ff1b9a83e0c28319aabaabac6c6f32906837d6fb.jpg",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones"],
    price: 8500,
  },
  {
    id: "P005",
    name: "quattro formaggi",
    desc: "Una variedad apreciada por los amantes del queso. No existe una única combinación universal: las recetas cambian según la región y la pizzería, permitiendo jugar con quesos de distintas intensidades, texturas y características.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6XDWfYhzNwXF3qv_ABcn5beCmlXx2IiXtQ&s",
    ingredients: ["mozzarella", "gorgonzola", "fontina", "provola"],
    price: 9590,
  },
  {
    id: "P006",
    name: "quattro stagioni",
    desc: "Su nombre significa «cuatro estaciones». Tradicionalmente se presenta dividida en cuatro sectores, cada uno con una combinación distinta, evocando los cambios y la variedad de los productos a lo largo del año.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdELA1QTzA0bzjRlNNKpmByVFVb0cQ1mIBjTVGNaW85DZal3HCSgp5yOA&s=10",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones", "alcachofas", "aceitunas"],
    price: 9990,
  },
  {
    id: "P007",
    name: "capricciosa",
    desc: "Una de las variedades clásicas de la tradición italiana. Su preparación combina distintos sabores y texturas, y se ha convertido en una presencia habitual en las cartas de las pizzerías italianas.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmK6ww1uDVYpFyv8nBTJWHKqLZpYbiJloHjQ&s",
    ingredients: ["tomate", "mozzarella", "jamón cocido", "champiñones", "alcachofas", "aceitunas"],
    price: 10500,
  },
  {
    id: "P008",
    name: "ortolana",
    desc: "Inspirada en la tradición italiana de aprovechar los productos de la huerta. Es una variedad especialmente versátil, en la que las verduras aportan colores, texturas y sabores diferentes según la temporada y la preparación.",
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
