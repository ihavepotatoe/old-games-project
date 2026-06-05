const productList = document.getElementById("games-container");

let allGames = [];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

async function fetchingGames() {
  try {
    const response = await fetch("https://v2.api.noroff.dev/gamehub");

    if (!response.ok) {
      throw new Error("Failed to fetch games");
    }

    const result = await response.json();
    allGames = result.data;
    return true;
  } catch (error) {
    productList.innerHTML =
      "<li>Something went wrong loading the games. Please try again later.</li>";
    return false;
  }
}

function loadGames(games) {
  productList.innerHTML = "";
  try {
    games.forEach((product) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = `product.html?id=${product.id}`;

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

      const img = document.createElement("img");
      img.src = product.image.url;
      img.alt = product.image.alt;

      const title = document.createElement("h3");
      title.textContent = product.title;

      const price = document.createElement("p");
      price.textContent = product.price;

      productList.appendChild(li);
      link.append(img, title, price);
      li.append(link);
      li.append(cartBtn);
    });
  } catch (error) {
    const errorText = document.createElement("p");
    errorText.textContent =
      "something went wrong loading the page please try refreshing. if the issue continues please contact customer support";
    document.body.appendChild(errorText);
  }
}

async function Wait() {
  const loading = document.createElement("p");
  loading.textContent = "LOADING";
  document.body.appendChild(loading);
  const success = await fetchingGames();

  if (!success) {
    loading.remove();
    return;
  }

  const savedGenre = sessionStorage.getItem("selectedGenre") || "All";

  if (savedGenre === "All") {
    loadGames(allGames);
  } else {
    filterGames(savedGenre);
  }

  document.getElementById("filter-box").value = savedGenre;

  document.getElementById("filter-box").addEventListener("change", (event) => {
    const genre = event.target.value;

    if (genre === "All") {
      loadGames(allGames);
      sessionStorage.setItem("selectedGenre", "All");
    } else {
      filterGames(genre);
    }
  });

  loading.remove();
}
Wait();

function filterGames(genre) {
  const filtered = allGames.filter((game) => game.genre === genre);
  sessionStorage.setItem("selectedGenre", genre);
  loadGames(filtered);
}
