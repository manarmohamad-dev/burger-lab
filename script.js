const WHATSAPP_NUMBER = "201225313341";

const burgers = [
  {
    id: "classic",
    name: "Classic Burger",
    price: 180,
    image: "./images/classic-burger.png"
  },
  {
    id: "double",
    name: "Double Burger",
    price: 260,
    image: "./images/double-burger.png"
  },
  {
    id: "chicken",
    name: "Chicken Burger",
    price: 190,
    image: "./images/chicken-burger.png"
  }
];

const extras = [
  { id: "cheese", name: "Extra Cheese", price: 25 },
  { id: "jalapenos", name: "Jalapenos", price: 15 },
  { id: "patty", name: "Extra Patty", price: 70 },
  { id: "bacon", name: "Bacon", price: 45 }
];

const sides = [
  { id: "none", name: "No Side", price: 0 },
  { id: "regular-fries", name: "Regular Fries", price: 55 },
  { id: "loaded-fries", name: "Loaded Fries", price: 95 }
];

const drinks = [
  { id: "none", name: "No Drink", price: 0 },
  { id: "cola", name: "Cola", price: 35 },
  { id: "lemonade", name: "Lemonade", price: 45 },
  { id: "water", name: "Water", price: 20 }
];

const state = {
  burgerId: "",
  extraIds: new Set(),
  sideId: "none",
  drinkId: "none",
  quantity: 1
};

const burgerOptions = document.getElementById("burgerOptions");
const extrasOptions = document.getElementById("extrasOptions");
const sideOptions = document.getElementById("sideOptions");
const drinkOptions = document.getElementById("drinkOptions");
const builderValidation = document.getElementById("builderValidation");
const summaryBurger = document.getElementById("summaryBurger");
const summaryList = document.getElementById("summaryList");
const summaryUnitPrice = document.getElementById("summaryUnitPrice");
const summaryTotalPrice = document.getElementById("summaryTotalPrice");
const mealQuantity = document.getElementById("mealQuantity");
const decreaseQty = document.getElementById("decreaseQty");
const increaseQty = document.getElementById("increaseQty");
const whatsappOrderBtn = document.getElementById("whatsappOrderBtn");
const builderSection = document.getElementById("builder");

function formatPrice(price) {
  return `${price} EGP`;
}

function getBurger() {
  return burgers.find((burger) => burger.id === state.burgerId);
}

function getSide() {
  return sides.find((side) => side.id === state.sideId) || sides[0];
}

function getDrink() {
  return drinks.find((drink) => drink.id === state.drinkId) || drinks[0];
}

function getSelectedExtras() {
  return extras.filter((extra) => state.extraIds.has(extra.id));
}

function getUnitPrice() {
  const burger = getBurger();
  if (!burger) return 0;

  const extrasTotal = getSelectedExtras().reduce((sum, extra) => sum + extra.price, 0);
  return burger.price + extrasTotal + getSide().price + getDrink().price;
}

function renderBurgerOptions() {
  burgerOptions.innerHTML = burgers.map((burger) => `
    <label class="burger-choice">
      <input type="radio" name="burger" value="${burger.id}">
      <span>
        <img src="${burger.image}" alt="${burger.name}">
        <strong>${burger.name}</strong>
        <small>${formatPrice(burger.price)}</small>
      </span>
    </label>
  `).join("");
}

function renderCheckboxOptions(container, items, name) {
  container.innerHTML = items.map((item) => `
    <label class="builder-option">
      <input type="checkbox" name="${name}" value="${item.id}">
      <span>${item.name} <small>+${formatPrice(item.price)}</small></span>
    </label>
  `).join("");
}

function renderRadioOptions(container, items, name, selectedId) {
  container.innerHTML = items.map((item) => `
    <label class="builder-option">
      <input type="radio" name="${name}" value="${item.id}" ${item.id === selectedId ? "checked" : ""}>
      <span>${item.name} <small>${item.price === 0 ? "Included" : `+${formatPrice(item.price)}`}</small></span>
    </label>
  `).join("");
}

function updateSelectedStates() {
  document.querySelectorAll("input[name='burger']").forEach((input) => {
    input.checked = input.value === state.burgerId;
  });

  document.querySelectorAll("input[name='extra']").forEach((input) => {
    input.checked = state.extraIds.has(input.value);
  });

  document.querySelectorAll("input[name='side']").forEach((input) => {
    input.checked = input.value === state.sideId;
  });

  document.querySelectorAll("input[name='drink']").forEach((input) => {
    input.checked = input.value === state.drinkId;
  });
}

function updateSummary() {
  const burger = getBurger();
  const selectedExtras = getSelectedExtras();
  const side = getSide();
  const drink = getDrink();
  const unitPrice = getUnitPrice();
  const totalPrice = unitPrice * state.quantity;

  mealQuantity.textContent = state.quantity;
  summaryBurger.textContent = burger ? burger.name : "Choose a burger";
  summaryList.innerHTML = `
    <li><span>Extras</span><strong>${selectedExtras.length ? selectedExtras.map((extra) => extra.name).join(", ") : "No extras"}</strong></li>
    <li><span>Side</span><strong>${side.name}</strong></li>
    <li><span>Drink</span><strong>${drink.name}</strong></li>
    <li><span>Quantity</span><strong>${state.quantity}</strong></li>
    <li><span>Item build</span><strong>${burger ? formatPrice(unitPrice) : "0 EGP"}</strong></li>
  `;
  summaryUnitPrice.textContent = formatPrice(unitPrice);
  summaryTotalPrice.textContent = formatPrice(totalPrice);

  updateSelectedStates();
}

function showValidation(message) {
  builderValidation.textContent = message;
  builderValidation.classList.toggle("active", Boolean(message));
}

function chooseBurger(burgerId, shouldAnnounce = true) {
  state.burgerId = burgerId;
  showValidation(shouldAnnounce ? "Burger selected. Customize your combo below." : "");
  updateSummary();
}

function scrollToBuilder() {
  builderSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleBuilderChange(event) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;

  if (input.name === "burger") {
    chooseBurger(input.value);
  }

  if (input.name === "extra") {
    input.checked ? state.extraIds.add(input.value) : state.extraIds.delete(input.value);
    updateSummary();
  }

  if (input.name === "side") {
    state.sideId = input.value;
    updateSummary();
  }

  if (input.name === "drink") {
    state.drinkId = input.value;
    updateSummary();
  }
}

function handleMenuOrder(event) {
  const button = event.target.closest(".menu-order-btn");
  if (!button) return;

  if (button.dataset.orderType === "burger") {
    chooseBurger(button.dataset.orderId);
  }

  if (button.dataset.orderType === "side") {
    state.sideId = button.dataset.orderId;
    showValidation("Side selected. Choose a burger to complete your combo.");
    updateSummary();
  }

  if (button.dataset.orderType === "drink") {
    state.drinkId = button.dataset.orderId;
    showValidation("Drink selected. Choose a burger to complete your combo.");
    updateSummary();
  }

  scrollToBuilder();
}

function updateQuantity(change) {
  state.quantity = Math.max(1, state.quantity + change);
  updateSummary();
}

function buildWhatsAppMessage() {
  const burger = getBurger();
  const selectedExtras = getSelectedExtras();
  const side = getSide();
  const drink = getDrink();
  const unitPrice = getUnitPrice();
  const totalPrice = unitPrice * state.quantity;

  return [
    "Hello Burger Lab, I would like to order:",
    "",
    `Burger: ${burger.name}`,
    `Extras: ${selectedExtras.length ? selectedExtras.map((extra) => extra.name).join(", ") : "No extras"}`,
    `Side: ${side.name}`,
    `Drink: ${drink.name}`,
    `Quantity: ${state.quantity}`,
    `Unit Price: ${formatPrice(unitPrice)}`,
    `Total Price: ${formatPrice(totalPrice)}`
  ].join("\n");
}

function orderOnWhatsApp() {
  if (!getBurger()) {
    showValidation("Please choose a burger before sending your order.");
    scrollToBuilder();
    return;
  }

  showValidation("");
  const message = encodeURIComponent(buildWhatsAppMessage());
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

function initMealBuilder() {
  renderBurgerOptions();
  renderCheckboxOptions(extrasOptions, extras, "extra");
  renderRadioOptions(sideOptions, sides, "side", state.sideId);
  renderRadioOptions(drinkOptions, drinks, "drink", state.drinkId);
  updateSummary();
}

initMealBuilder();

document.addEventListener("click", handleMenuOrder);
document.getElementById("mealBuilderForm").addEventListener("change", handleBuilderChange);
decreaseQty.addEventListener("click", () => updateQuantity(-1));
increaseQty.addEventListener("click", () => updateQuantity(1));
whatsappOrderBtn.addEventListener("click", orderOnWhatsApp);
