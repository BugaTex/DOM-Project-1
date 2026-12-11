// ==========================================
// 1. SELECT GLOBAL ELEMENTS
// ==========================================
const totalSpan = document.querySelector(".total");
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const heartButtons = document.querySelectorAll(".fa-heart");


// ==========================================
// 2. FUNCTION TO UPDATE TOTAL PRICE
// ==========================================
function updateTotal() {
  let total = 0;

  // Select all outer product cards currently in the DOM
  const cards = document.querySelectorAll(".list-products > .card-body");

  cards.forEach(card => {
    // Get unit price text (e.g., "100 $") and convert to number (100)
    const unitPriceText = card.querySelector(".unit-price").textContent;
    const unitPrice = parseFloat(unitPriceText.replace("$", ""));

    // Get quantity text (e.g., "2") and convert to integer (2)
    const quantity = parseInt(card.querySelector(".quantity").textContent);

    // Multiply and add to running total
    total += unitPrice * quantity;
  });

  // Update the total display on the screen
  totalSpan.textContent = `${total} $`;
}


// ==========================================
// 3. INCREASE QUANTITY ("+" BUTTONS)
// ==========================================
plusButtons.forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent);

    quantity++;
    quantitySpan.textContent = quantity;

    updateTotal();
  });
});


// ==========================================
// 4. DECREASE QUANTITY ("-" BUTTONS)
// ==========================================
minusButtons.forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);

    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;

      updateTotal();
    }
  });
});


// ==========================================
// 5. DELETE ITEMS FROM CART (TRASH BUTTONS)
// ==========================================
deleteButtons.forEach(btn => {
  btn.addEventListener("click", function () {
    const productCard = this.closest(".list-products > .card-body");
    productCard.remove();

    updateTotal();
  });
});


// ==========================================
// 6. LIKE ITEMS (HEART BUTTONS)
// ==========================================
heartButtons.forEach(btn => {
  btn.addEventListener("click", function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
});