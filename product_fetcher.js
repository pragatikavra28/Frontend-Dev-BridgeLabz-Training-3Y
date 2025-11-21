async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const products = await response.json();

    products.forEach(prod => {
      console.log("Product:", prod.title);
      console.log("Price: $" + prod.price);
      console.log("Image:", prod.image);
      console.log("---------------------------");
    });
  } catch (err) {
    console.error("Failed to load products. Please try again.");
    console.error("Error:", err.message);
  }
}

fetchProducts();