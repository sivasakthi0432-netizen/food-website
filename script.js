
const chickenItems = [
  { name: "Grilled Chicken", price: 220, img: "images/1.png" ,cost:220,id:1},
  { name: "Chicken Fry", price: 180, img: "images/2.png" ,cost:180,id:2},
  { name: "Chicken Biryani", price: 250, img: "images/3.jpg",cost:220,id:3 },
  { name: "Chicken 65", price: 190, img: "images/4.jpg" ,cost:220,id:4},
  { name: "Butter Chicken", price: 260, img: "images/5.png",cost:220,id:5 },
  { name: "Tandoori Chicken", price: 280, img: "images/6.png" ,cost:220,id:6},
  { name: "Chicken Lollipop", price: 210, img: "images/7.jpg" ,cost:220,id:7},
  { name: "Chicken Wings", price: 200, img: "images/8.png",cost:220,id:8},
  { name: "Pepper Chicken", price: 230, img: "images/9.jpg" ,cost:220,id:9},
  { name: "Chicken Pakoda", price: 170, img: "images/10.png" ,cost:220,id:10},

  { name: "Kadai Chicken", price: 260, img: "images/11.png" ,cost:220,id:11},
  { name: "Chicken Manchurian", price: 220, img: "images/12.jpg",cost:220,id:12},
  { name: "Chilli Chicken", price: 210, img: "images/13.jpg" ,cost:220,id:13},
  { name: "Chicken Shawarma", price: 240, img: "images/14.jpg" ,cost:220,id:14},
  { name: "Chicken Roast", price: 270, img: "images/15.jpg",cost:220,id:15 },

  { name: "Hyderabadi Chicken", price: 290, img: "images/16.png",cost:220,id:16 },
  { name: "Chicken Curry", price: 200, img: "images/17.jpg" ,cost:220,id:17},
  { name: "Chicken Masala", price: 220, img: "images/18.png" ,cost:220,id:18},
  { name: "Chicken Kebab", price: 230, img: "images/19.jpg",cost:220,id:19 },
  { name: "Chicken Seekh Kebab", price: 250, img: "images/20.jpg",cost:220,id:20 },

  { name: "Chicken Roll", price: 160, img: "images/21.png",cost:220,id:21},
  { name: "Chicken Nuggets", price: 150, img: "images/22.jpg" ,cost:220,id:22},
  { name: "Chicken Burger", price: 180, img: "images/23.jpg",cost:220,id:23 },
  { name: "Chicken Pizza", price: 300, img: "images/24.jpg" ,cost:220,id:24},
  { name: "Chicken Pasta", price: 260, img: "images/25.jpg" ,cost:220,id:25},

  { name: "BBQ Chicken", price: 290, img: "images/26.png" ,cost:220,id:26},
  { name: "Chicken Stew", price: 210, img: "images/27.jpg",cost:220,id:27 },
  { name: "Chicken Soup", price: 140, img: "images/28.png" ,cost:220,id:28},
  { name: "Chicken Salad", price: 190, img: "images/29.jpg" ,cost:220,id:29},
  { name: "Chicken Popcorn", price: 170, img: "images/30.png" ,cost:220,id:30},
];

const chikencontainer = document.getElementById("chickenList");

if (chikencontainer) {
  chickenItems.forEach(item => {
    chikencontainer.innerHTML += `
      <div class="food-box">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>

      </div>
    `;
  });
}





const muttonItems = [
 
  { name: "Mutton Biryani", price: 320, img: "images/m1.webp",cost:320,id:31 },
  { name: "Mutton Curry", price: 280, img: "images/m2.png",cost:280,id:32 },
  { name: "Mutton Fry", price: 300, img: "images/m3.jpg" ,cost:300,id:33},
  { name: "Pepper Mutton", price: 290, img: "images/m4.jpg",cost:290,id:34 },
  { name: "Mutton Chukka", price: 310, img: "images/m5.jpg",cost:310,id:35 },

  { name: "Mutton Kebab", price: 270, img: "images/m6.jpg",cost:270,id:36 },
  { name: "Rogan Josh", price: 330, img: "images/m7.png",cost:330,id:37 },
  { name: "Mutton Masala", price: 300, img: "images/m8.webp",cost:300,id:38 },
  { name: "Mutton Sukka", price: 290, img: "images/m9.jpg",cost:290,id:39 },
  { name: "Mutton Stew", price: 260, img: "images/m10.png",cost:260,id:40 },

  { name: "Mutton Vindaloo", price: 320, img: "images/m11.jpg",cost:320,id:41 },
  { name: "Mutton Korma", price: 310, img: "images/m12.png",cost:310,id:42 },
  { name: "Sheekh Kebab", price: 280, img: "images/m13.png",cost:280,id:43 },
  { name: "Mutton Roast", price: 340, img: "images/m14.jpg",cost:340,id:44 },
  { name: "Hyderabadi Mutton", price: 350, img: "images/m15.jpg",cost:350,id:45 },

  { name: "Country Mutton", price: 360, img: "images/m16.jpg",cost:360,id:46 },
  { name: "Mutton Pepper Roast", price: 330, img: "images/m17.png",cost:330,id:47 },
  { name: "Mutton Ghee Roast", price: 370, img: "images/m18.jpg",cost:370,id:48 },
  { name: "Mutton Gravy", price: 290, img: "images/m19.png",cost:290,id:49 },
  { name: "Spicy Mutton Fry", price: 340, img: "images/m20.JPG",cost:340,id:50 },
];

const muttoncontainer = document.getElementById("muttonList");

if (muttoncontainer) {
  muttonItems.forEach(item => {
    muttoncontainer.innerHTML += `
      <div class="food-box">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>
      </div>
    `;
  });
}



const vegItems = [
  { name: "Veg Biryani", price: 180, img: "images/v1.png",cost:180,id:51 },
  { name: "Paneer Butter Masala", price: 220, img: "images/v2.webp",cost:220,id:52 },
  { name: "Paneer Tikka", price: 240, img: "images/v3.jpg",cost:240,id:53 },
  { name: "Veg Fried Rice", price: 160, img: "images/v4.jpg",cost:160,id:54 },
  { name: "Vegetable Curry", price: 150, img: "images/v5.png",cost:150,id:55 },

  { name: "Veg Korma", price: 190, img: "images/v6.jpg",cost:190,id:56 },
  { name: "Aloo Gobi", price: 140, img: "images/v7.png",cost:140,id:57 },
  { name: "Veg Manchurian", price: 170, img: "images/v8.jpg",cost:170,id:58 },
  { name: "Veg Noodles", price: 160, img: "images/v9.jpg",cost:160,id:59 },
  { name: "Palak Paneer", price: 210, img: "images/v10.png",cost:210,id:60 },

  { name: "Veg Pulao", price: 150, img: "images/v11.webp",cost:150,id:61 },
  { name: "Chole Masala", price: 180, img: "images/v12.jpg",cost:180,id:62 },
  { name: "Rajma Curry", price: 180, img: "images/v13.jpg",cost:180,id:63 },
  { name: "Dal Tadka", price: 140, img: "images/v14.jpg",cost:140,id:64 },
  { name: "Veg Cutlet", price: 120, img: "images/v15.jpg",cost:120,id:65 },

  { name: "Veg Pakoda", price: 110, img: "images/v16.jpg",cost:110,id:66 },
  { name: "Veg Salad", price: 130, img: "images/v17.png",cost:130,id:67 },
  { name: "Mushroom Masala", price: 220, img: "images/v18.png",cost:220,id:68 },
  { name: "Paneer Fried Rice", price: 200, img: "images/v19.jpg",cost:200,id:69 },
  { name: "Veg Sandwich", price: 120, img: "images/v20.jpg",cost:120,id:70 },
];

const vegContainer = document.getElementById("vegList");

if (vegContainer) {
  vegItems.forEach(item => {
    vegContainer.innerHTML += `
      <div class="food-box">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>
      </div>
    `;
  });
}

const pizzaItems = [
  { name: "Margherita Pizza", price: 199, img: "images/p1.jpg" ,cost:199,id:71},
  { name: "Cheese Burst Pizza", price: 249, img: "images/p2.jpeg" ,cost:249,id:72},
  { name: "Veg Supreme Pizza", price: 269, img: "images/p3.jpg" ,cost:269,id:73},
  { name: "Farm House Pizza", price: 279, img: "images/p4.jpeg" ,cost:279,id:74},
  { name: "Paneer Tikka Pizza", price: 299, img: "images/p5.jpg" ,cost:299,id:75},

  { name: "BBQ Chicken Pizza", price: 329, img: "images/p6.jpg" ,cost:329,id:76},
  { name: "Pepperoni Pizza", price: 349, img: "images/p7.jpg" ,cost:349,id:77},
  { name: "Chicken Sausage Pizza", price: 319, img: "images/p8.jpg" ,cost:319,id:78},
  { name: "Mexican Green Wave Pizza", price: 289, img: "images/p9.jpeg" ,cost:289,id:79},
  { name: "Spicy Chicken Pizza", price: 309, img: "images/p10.jpg" ,cost:309,id:80},

  { name: "Mushroom Delight Pizza", price: 259, img: "images/p11.webp" ,cost:259,id:81},
  { name: "Corn & Cheese Pizza", price: 239, img: "images/p12.png" ,cost:239,id:82}
];
const pizzaContainer = document.getElementById("pizzaList");

if (pizzaContainer) {
  pizzaItems.forEach(item => {
    pizzaContainer.innerHTML += `
      <div class="food-box">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>
      </div>
    `;
  });
}


const chapathiItems = [
  { name: "Plain Chapathi (2 pcs)", price: 40, img: "images/c1.jpg" ,cost:40,id:83},
  { name: "Chapathi with Veg Kurma", price: 70, img: "images/c2.jpg" ,cost:70,id:84},
  { name: "Chapathi with Dal Fry", price: 60, img: "images/c3.jpg" ,cost:60,id:85},
  { name: "Chapathi with Chole Masala", price: 75, img: "images/c4.jpeg" ,cost:75,id:86},
  { name: "Chapathi with Paneer Butter Masala", price: 90, img: "images/c5.jpg" ,cost:90,id:87},
  { name: "Chapathi with Mushroom Masala", price: 85, img: "images/c6.webp" ,cost:85,id:88},
  { name: "Chapathi with Aloo Curry", price: 65, img: "images/c7.jpg" ,cost:65,id:89},
  { name: "Chapathi with Mix Veg", price: 70, img: "images/c8.jpg" ,cost:70,id:90},
  { name: "Chapathi with Kadai Paneer", price: 95, img: "images/c9.jpg" ,cost:95,id:91},
  { name: "Chapathi with Kurma", price: 75, img: "images/c10.jpeg" ,cost:75,id:92}
];
const chapathiContainer = document.getElementById("chapathiList");

if (chapathiContainer) {
  chapathiItems.forEach(item => {
    chapathiContainer.innerHTML += `
      <div class="food-box">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>
      </div>
    `;
  });
}


const parottaItems = [
  { name: "Plain Parotta", price: 40, img: "images/po1.jpg",cost:40,id:93},
  { name: "Parotta with Salna", price: 60, img: "images/po2.jpg",cost:60,id:94 },
  { name: "Parotta with Veg Kurma", price: 70, img: "images/po3.jpg",cost:70,id:95 },
  { name: "Egg Kothu Parotta", price: 90, img: "images/po4.jpg",cost:90,id:96 },
  { name: "Chicken Kothu Parotta", price: 120, img: "images/po5.jpg",cost:120,id:97 },

  { name: "Veg Kothu Parotta", price: 85, img: "images/po6.webp",cost:85,id:98 },
  { name: "Parotta with Chicken Curry", price: 110, img: "images/po7.jpg",cost:110,id:99 },
  { name: "Parotta with Mutton Curry", price: 140, img: "images/po8.jpg",cost:140,id:100 },
  { name: "Parotta with Beef Curry", price: 130, img: "images/po9.webp",cost:130,id:101 },
  { name: "Parotta with Paneer Butter Masala", price: 120, img: "images/po10.jpg",cost:120,id:102 },

  { name: "Parotta with Mushroom Masala", price: 110, img: "images/po11.jpg",cost:110,id:103 },
  { name: "Parotta with Chicken Gravy", price: 115, img: "images/po12.jpg",cost:115,id:104 },
  { name: "Parotta with Pepper Chicken", price: 125, img: "images/po13.jpg",cost:125,id:105 },
  { name: "Parotta with Chilli Chicken", price: 120, img: "images/po14.jpg",cost:120,id:106 },
  { name: "Parotta with Egg Curry", price: 95, img: "images/po15.jpg",cost:95,id:107 },

  { name: "Kerala Parotta Special", price: 80, img: "images/po16.webp",cost:80,id:108 },
  { name: "Parotta Combo Meal", price: 150, img: "images/po17.jpg",cost:150,id:109 },
  { name: "Parotta with Veg Salna", price: 65, img: "images/po18.jpg",cost:65,id:110 },
  { name: "Parotta with Chettinad Chicken", price: 135, img: "images/po19.jpg",cost:135,id:111 },
  { name: "Parotta with Kurma", price: 75, img: "images/po20.webp",cost:75,id:112 }
];

const parottaContainer = document.getElementById("parottaList");

if (parottaContainer) {
  parottaItems.forEach(item => {
    parottaContainer.innerHTML += `
      <div class="food-box">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>
      </div>
    `;
  });
}
// GET CART FROM STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      img: window.location.origin + "/" + img, // ✅ FIX
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart");
}

// LOAD CART PAGE
function loadCart() {
  const cartDiv = document.getElementById("cartItems");
  const itemTotal = document.getElementById("itemTotal");
  const grandTotal = document.getElementById("grandTotal");

  if (!cartDiv) return;

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartDiv.innerHTML += `
      <div class="cart-card">
        <div class="cart-left">
          <img src="${item.img}">
          <div>
            <h4>${item.name}</h4>
            <p>₹${item.price}</p>
          </div>
        </div>

        <div class="qty-box">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
          
        </div>
        <button class="delete-btn" onclick="removeItem(${index})">✖</button>
      </div>
      
    `;
  });

  itemTotal.innerText = "₹" + total;
  grandTotal.innerText = "₹" + (total + 40);
}

// CHANGE QTY
function changeQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();


function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}  // remove item completely

  function goToPayment() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("🛒 Your cart is empty!\nPlease add items before payment.");
    return;
  }

  window.location.href = "payment.html";
}
function renderItems(items, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  items.forEach(item => {
    container.innerHTML += `
      <div class="food-box">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${item.name}', ${item.price}, '${item.img}')">
          Add to Cart
        </button>
      </div>
    `;
  });
  renderItems(chickenItems, "chickenList");
}
function searchItems() {
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  if (searchText === "") {
    renderItems(chickenItems, "chickenList");
    return;
  }

  const filteredItems = chickenItems.filter(item =>
    item.name.toLowerCase().includes(searchText)
  );

  renderItems(filteredItems, "chickenList");
}
if (searchText.length > 0) {
  document.getElementById("searchInput").style.display = "none";
}
function loadOrders() {
  const orderList = document.getElementById("orderList");
  if (!orderList) return;

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (orders.length === 0) {
    orderList.innerHTML = "<p>No orders yet 😔</p>";
    return;
  }

  orderList.innerHTML = "";

  orders.forEach(order => {
    let total = 0;

    order.items.forEach(item => {
      total += item.price * item.qty;
    });

    orderList.innerHTML += `
      <div class="order-card">
        <h3>Order ID: ${order.id}</h3>
        <p>Date: ${order.date}</p>
        <p>Status: ${order.status}</p>

        ${order.items.map(item => `
          <div class="order-item">
            <img src="${item.img}">
            <span>${item.name} × ${item.qty}</span>
            <span>₹${item.price * item.qty}</span>
          </div>
        `).join("")}

        <h4>Total: ₹${total + 40}</h4>
      </div>
    `;
  });
}

loadOrders();
JSON.parse(localStorage.getItem("orders"))
function openOrders() {
  window.location.href = "orders.html";
}
