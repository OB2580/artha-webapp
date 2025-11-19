// Инициализация WebApp
let tg = window.Telegram.WebApp;
tg.expand();

// Пример блюд — позже заменим твоим реальным меню
const items = [
  { name: "Omelette", price: 180 },
  { name: "Salmon Toast", price: 220 },
  { name: "Syrniki", price: 260 },
  { name: "Fresh Juice", price: 100 }
];

// Корзина
let cart = [];

// Рендерим блюда
function renderItems() {
  let block = document.getElementById("items");

  items.forEach((item, index) => {
    let div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <div>
        <div class="item-name">${item.name}</div>
        <div class="item-price">${item.price} THB</div>
      </div>
      <button class="btn" onclick="addToCart(${index})">Add</button>
    `;

    block.appendChild(div);
  });
}

// Добавление в корзину
function addToCart(i) {
  cart.push(items[i]);
  renderCart();
}

// Рендер корзины
function renderCart() {
  let block = document.getElementById("cart-items");
  block.innerHTML = "";

  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.innerHTML = `${item.name} — ${item.price} THB`;
    block.appendChild(div);
  });
}

// Отправка данных боту
document.getElementById("print-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    tg.showAlert("Cart is empty!");
    return;
  }

  let text = "ORDER:\n";
  cart.forEach(item => {
    text += `${item.name} — ${item.price} THB\n`;
  });

  // Отправляем заказ боту
  tg.sendData(text);

  tg.close();
});

// Запускаем
renderItems();
