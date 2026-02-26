let orders = JSON.parse(localStorage.getItem("orders")) || [];
let ordersList = document.getElementById("ordersList");

if (orders.length === 0) {
  ordersList.innerHTML = "<p style='text-align:center;'>No Orders Found 😢</p>";
}

orders.forEach((order, index) => {
  let itemsHTML = "";

  order.items.forEach(item => {
    itemsHTML += `<li>${item.name} × ${item.qty}</li>`;
  });

  ordersList.innerHTML += `
    <div class="order-card">
      <div class="order-header">
        <strong>Order #${order.id}</strong>
        <span class="status success">Success</span>
      </div>

      <small>${order.date}</small>

      <ul class="items">
        ${itemsHTML}
      </ul>

      <button class="cancel-btn" onclick="cancelOrder(${index})">
        ❌ Cancel Order
      </button>
    </div>
  `;
});

function cancelOrder(index) {
  if (confirm("Are you sure to cancel this order?")) {
    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    location.reload();
  }
}