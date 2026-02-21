let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productBox = document.getElementById("product-box");
productBox.innerHTML = "";

function renderCart() {
  productBox.innerHTML = "";
  let total = 0;

  const loading = document.createElement("p");
  loading.textContent = "LOADING";
  productBox.appendChild(loading);

  try {
    cart.forEach((item) => {
      const li = document.createElement("li");

      total += Number(item.price * item.quantity);

      const title = document.createElement("h3");
      title.textContent = item.title;

      const price = document.createElement("P");
      price.textContent = item.price * item.quantity;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "remove";

      const itemQuantity = document.createElement("p");
      itemQuantity.textContent = "quantity " + item.quantity;

      removeBtn.addEventListener("click", () => {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          cart = cart.filter((p) => p.id !== item.id);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      productBox.appendChild(li);
      li.append(title, price, itemQuantity, removeBtn);
    });

    const totalElement = document.createElement("h2");
    totalElement.textContent = "Total: $" + total.toFixed(2);
    productBox.appendChild(totalElement);
  } catch (error) {
    productBox.innerHTML = "";
    const errorMessage = document.createElement("p");
    errorMessage.textContent =
      "There was an error loading your cart. please try refreshing the page. If this error continues please contact customer support";
    productBox.appendChild(errorMessage);
  } finally {
    loading.remove();
  }
}

renderCart();
