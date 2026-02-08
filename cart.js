function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart");
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let table = document.getElementById("cart-items");
  let total = 0;

  cart.forEach(item => {
    let row = table.insertRow();
    row.insertCell(0).textContent = item.name;
    row.insertCell(1).textContent = "$" + item.price.toFixed(2);
    total += item.price;
  });

  document.getElementById("total").textContent = "$" + total.toFixed(2);
}

function clearCart() {
  localStorage.removeItem("cart");
  location.reload();
}