function analyzePurchases(purchases, priceLimit) {

  function isAboveLimit(price, limit) {
    return price > limit;
  }

  function addCategoryCount(counts, category) {
    counts[category] ? counts[category]++ : counts[category] = 1;
  }

  function findMostFrequentCategory(counts) {
    let mostFrequent = "";
    let maxCount = 0;

    for (let category in counts) {
      counts[category] > maxCount
        ? (maxCount = counts[category], mostFrequent = category)
        : null;
    }

    return mostFrequent;
  }

  let totalPrice = 0;
  let totalCount = 0;
  let categoryCount = {};

  for (let i = 0; i < purchases.length; i++) {
    let product = purchases[i];

    if (isAboveLimit(product.p, priceLimit)) {
      totalPrice += product.p;
      totalCount++;
      addCategoryCount(categoryCount, product.c);
    }
  }

  let averagePrice = totalCount > 0 ? totalPrice / totalCount : 0;

  let mostFrequentCategory = findMostFrequentCategory(categoryCount);

  console.log("Moyenne des prix :", averagePrice);
  console.log("Catégorie la plus fréquente :", mostFrequentCategory);
}
