function filterByPrice(product, minimumPrice, maximumPrice) {
  return product.price >= minimumPrice && product.price <= maximumPrice;
}

function sortByName(a, b) {
  return a.name > b.name ? 1 : a.name < b.name ? -1 : 0;
}

function sortByPrice(a, b) {
  return a.price - b.price;
}

function filterAndSortProducts(products, minimumPrice, maximumPrice, sortCriterion) {
  const productsCopy = products.slice();

  const filteredProducts = productsCopy.filter(product =>
    filterByPrice(product, minimumPrice, maximumPrice)
  );

const sortedProducts = filteredProducts.sort((a, b) => 
  sortCriterion === "name" ? sortByName(a, b) :
  sortCriterion === "price" ? sortByPrice(a, b) :
  0
);

  return sortedProducts;
}

const catalog = [
  { name: "Sneakers", price: 80 },
  { name: "Hat", price: 25 },
  { name: "Watch", price: 120 },
  { name: "Socks", price: 10 }
];

const result = filterAndSortProducts(catalog, 20, 100, "price");
console.log("Résultat final :", result);