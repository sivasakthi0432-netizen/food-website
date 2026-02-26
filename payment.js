let cart = JSON.parse(localStorage.getItem("cart")) || [];

const paymentItems = document.getElementById("paymentItems");
const payItemTotal = document.getElementById("payItemTotal");
const payGrandTotal = document.getElementById("payGrandTotal");

let total = 0;

// SHOW ITEMS
cart.forEach(item => {
  total += item.price * item.qty;

  paymentItems.innerHTML += `
    <div class="pay-row">
      <span>${item.name} × ${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
    </div>
  `;
});

payItemTotal.innerText = "₹" + total;
payGrandTotal.innerText = "₹" + (total + 40);

// ✅ CONFIRM PAYMENT (FINAL)
function confirmPayment() {
  const sound = document.getElementById("successSound");

  // play success sound
  sound.play();

  // save order (optional – if you already do this, keep it)
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  orders.push({
    id: Date.now(),
    date: new Date().toLocaleString(),
    items: cart
  });

  localStorage.setItem("orders", JSON.stringify(orders));

  // clear cart
  localStorage.removeItem("cart");

  // delay redirect so sound can play
  setTimeout(() => {
    window.location.href = "success.html";
  }, 1500); // 1.5 seconds
}