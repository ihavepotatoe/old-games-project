const productPage = document.getElementById("product-page");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const gamePage = `https://v2.api.noroff.dev/gamehub/${id}`;

async function getProduct() {
  const loading = document.createElement("p");
  loading.textContent = "LOADING";
  document.body.appendChild(loading);
  try {
    const response = await fetch(gamePage);
    const result = await response.json();
    const product = result.data;

    productPage.textContent = "";

    const img = document.createElement("img");
    img.src = product.image.url;
    img.alt = product.image.alt;

    const title = document.createElement("h2");
    title.textContent = product.title;

    const description = document.createElement("p");
    description.textContent = product.description;

    const genre = document.createElement("p");
    genre.textContent = product.genre;

    const ageRating = document.createElement("p");
    ageRating.textContent = product.ageRating;

    const released = document.createElement("p");
    released.textContent = "released " + product.released;

    const price = document.createElement("p");
    price.textContent = "price " + product.price;

    const cartBtn = document.createElement("button");
    cartBtn.textContent = "add to cart";

    cartBtn.addEventListener("click", () => {
      const existing = cart.find((p) => p.id === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
    });

    productPage.append(
      title,
      img,
      description,
      genre,
      ageRating,
      released,
      price,
      cartBtn,
    );
  } catch (error) {
    const errorText = document.createElement("p");
    errorText.textContent =
      "something went wrong loading the page please try refreshing. if the issue continues please contact customer support";
    document.body.appendChild(errorText);
  } finally {
    loading.remove();
  }
}

getProduct();
