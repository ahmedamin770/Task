const productsContainer = document.getElementById("products");

async function loadProducts() {
  try {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    data.forEach(product => {
      let card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h4>${product.title}</h4>
        <p>$${product.price}</p>
        <button>Buy Now</button>
      `;

      productsContainer.appendChild(card);
    });
  } catch (error) {
    productsContainer.innerHTML = "<p style='color:red;'>Failed to load products</p>";
  }
}

loadProducts();