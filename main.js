
const categories = [
  "Fast Food",
  "Milliy taomlar",
  "Desert",
  "Ichimliklar",
  "Turk taomlari",
  "Boshqa taomlar"
];

const photo = {
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  fries: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
  hotdog: "https://images.unsplash.com/photo-1612392062631-94dd858cba88?w=600",
  plov: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
  kebab: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
  cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
  icecream: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
  juice: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
  coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
  doner: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600",
  pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
};

const foodNames = [
  [
    "Cheeseburger", "Gamburger", "Double Burger", "Chicken Burger",
    "Big Burger", "Mini Burger", "Pepperoni Pizza", "Margarita Pizza",
    "Kartoshka fri", "Hot Dog", "Club Sandwich", "Chicken Nuggets",
    "Lavash", "Shaurma", "Chicken Wings"
  ],
  [
    "Osh", "Manti", "Chuchvara", "Lag'mon", "Shashlik",
    "Norin", "Somsa", "Mastava", "Sho'rva", "Dimlama",
    "Qozon kabob", "Beshbarmoq", "Xonim", "Moshxo'rda", "Tandir go'sht"
  ],
  [
    "Shokolad tort", "Medovik", "Cheesecake", "Tiramisu",
    "Muzqaymoq", "Donut", "Kruassan", "Napoleon",
    "Brauni", "Makaron", "Pankeyk", "Vafli",
    "Fruit Cake", "Ekler", "Choco Roll"
  ],
  [
    "Coca Cola", "Fanta", "Sprite", "Pepsi", "Limonad",
    "Apelsin sharbati", "Olma sharbati", "Mango Juice",
    "Suv", "Ko'k choy", "Qora choy", "Coffee",
    "Latte", "Cappuccino", "Milkshake"
  ],
  [
    "Doner", "Turk kebab", "Adana kebab", "Iskender kebab",
    "Turk lahmacun", "Pide", "Turk baklava", "Menemen",
    "Turk borek", "Kofte", "Tantuni", "Gozleme",
    "Turk pilaf", "Durum", "Chicken Doner"
  ],
  [
    "Pasta", "Lasagna", "Sushi", "Ramen", "Steak",
    "Caesar Salad", "Greek Salad", "Fish and Chips",
    "Grilled Chicken", "Taco", "Burrito", "Risotto",
    "Seafood", "Sandwich", "Vegetable Salad"
  ]
];

const imageByCategory = [
  [photo.burger, photo.pizza, photo.fries, photo.hotdog],
  [photo.plov, photo.kebab],
  [photo.cake, photo.icecream],
  [photo.juice, photo.coffee],
  [photo.doner, photo.kebab],
  [photo.pasta, photo.pizza]
];

let foods = [];
let cart = [];
let selectedCategory = "Barchasi";

foodNames.forEach((names, categoryIndex) => {
  names.forEach((name, index) => {
    foods.push({
      id: categoryIndex * 15 + index + 1,
      name,
      category: categories[categoryIndex],
      price: 15000 + index * 2500,
      image: imageByCategory[categoryIndex][index % imageByCategory[categoryIndex].length]
    });
  });
});

function renderCategories() {
  const container = document.getElementById("categories");

  container.innerHTML = ["Barchasi", ...categories].map(category => `
    <button class="category-btn ${selectedCategory === category ? "active" : ""}"
      onclick="selectCategory('${category}')">
      ${category}
    </button>
  `).join("");
}

function selectCategory(category) {
  selectedCategory = category;
  renderCategories();
  renderFoods();
}

function renderFoods() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = foods.filter(food =>
    (selectedCategory === "Barchasi" || food.category === selectedCategory) &&
    food.name.toLowerCase().includes(search)
  );

  document.getElementById("foods").innerHTML = filtered.map(food => `
    <div class="food-card">
      <img src="${food.image}" alt="${food.name}" loading="lazy">
      <div class="food-info">
        <h3>${food.name}</h3>
        <p>${food.price.toLocaleString("uz-UZ")} so'm</p>
        <button class="add-btn" onclick="addToCart(${food.id})">
          + Savatchaga
        </button>
      </div>
    </div>
  `).join("") || "<p>Taom topilmadi</p>";
}

function addToCart(id) {
  const item = cart.find(x => x.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = count;

  const total = cart.reduce((sum, item) => {
    const food = foods.find(x => x.id === item.id);
    return sum + food.price * item.quantity;
  }, 0);

  document.getElementById("total").textContent =
    total.toLocaleString("uz-UZ");

  document.getElementById("cartItems").innerHTML = cart.map(item => {
    const food = foods.find(x => x.id === item.id);

    return `
      <div class="cart-row">
        <div>
          <b>${food.name}</b>
          <p>${(food.price * item.quantity).toLocaleString("uz-UZ")} so'm</p>
        </div>
        <div>
          <button onclick="changeQuantity(${food.id},-1)">−</button>
          ${item.quantity}
          <button onclick="changeQuantity(${food.id},1)">+</button>
        </div>
      </div>
    `;
  }).join("") || "<p>Savatcha bo'sh</p>";
}

function changeQuantity(id, amount) {
  const item = cart.find(x => x.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(x => x.id !== id);
  }

  updateCart();
}

function openCart() {
  document.getElementById("cartModal").style.display = "flex";
  updateCart();
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

function checkout() {
  if (cart.length === 0) {
    alert("Savatcha bo'sh!");
    return;
  }

  closeCart();
  document.getElementById("orderModal").style.display = "flex";
}

function closeOrder() {
  document.getElementById("orderModal").style.display = "none";
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = new FormData(this);

  const order = {
    id: Date.now(),
    name: form.get("name"),
    phone: form.get("phone"),
    house: form.get("house"),
    room: form.get("room"),
    comment: form.get("comment"),
    items: cart.map(item => {
      const food = foods.find(x => x.id === item.id);
      return {
        name: food.name,
        price: food.price,
        quantity: item.quantity
      };
    }),
    total: cart.reduce((sum, item) => {
      const food = foods.find(x => x.id === item.id);
      return sum + food.price * item.quantity;
    }, 0),
    status: "Yangi buyurtma",
    date: new Date().toLocaleString("uz-UZ")
  };

  const orders = JSON.parse(localStorage.getItem("foodOrders") || "[]");
  orders.push(order);
  localStorage.setItem("foodOrders", JSON.stringify(orders));

  alert("Buyurtmangiz qabul qilindi!");

  cart = [];
  updateCart();
  this.reset();
  closeOrder();
});

renderCategories();
renderFoods();
updateCart();
