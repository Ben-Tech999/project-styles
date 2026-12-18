
// Mobile navigation
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", function() {
  navLinks.classList.toggle("open");
});

// Dungeon Inventory JavaScript project
const inventory = [
  "Health Potion",
  "Old Map",
  "Silver Key"
];

const inventoryList = document.querySelector("#inventory-list");
const inventoryCount = document.querySelector("#inventory-count");

function showInventory() {
  inventoryList.innerHTML = "";

  inventory.forEach(function(item) {
    const li = document.createElement("li");
    li.textContent = item;
    inventoryList.appendChild(li);
  });

  inventoryCount.textContent =
    "Items in inventory: " + inventory.length;
}

document.querySelector("#add-item").addEventListener("click", function() {
  const input = document.querySelector("#item-input");
  const newItem = input.value.trim();

  if (newItem !== "") {
    inventory.push(newItem);
    input.value = "";
    showInventory();
  }
});

showInventory();

// Tax Calculator JavaScript project
function calculateTotal(price, taxPercent) {
  const tax = price * (taxPercent / 100);
  return price + tax;
}

document.querySelector("#calculate-tax").addEventListener("click", function() {
  const price = Number(document.querySelector("#price-input").value);
  const tax = Number(document.querySelector("#tax-input").value);

  const result = document.querySelector("#tax-result");

  if (
    price >= 0 &&
    tax >= 0 &&
    tax <= 100 &&
    document.querySelector("#price-input").value !== "" &&
    document.querySelector("#tax-input").value !== ""
  ) {
    const total = calculateTotal(price, tax);
    result.textContent = "$" + total.toFixed(2);
  } else {
    result.textContent = "Check inputs";
  }
});
