// Variables to store cart count and total price
let cartCount = 0;
let cartTotal = 0;

// Function to add a product to the cart with a flying animation
function addToCart(productName, price, buttonElement) {
  // Find the product icon inside the clicked card or table column
  let container = buttonElement.parentElement;
  let iconElement = container.querySelector(".icon, .table-icon");
  let cartBox = document.getElementById("cart-box");

  // Get screen positions of the icon and the top-right cart box
  let startPos = iconElement.getBoundingClientRect();
  let endPos = cartBox.getBoundingClientRect();

  // Create a temporary floating emoji copy
  let flyer = document.createElement("div");
  flyer.innerText = iconElement.innerText;
  flyer.className = "flying-item";
  flyer.style.left = startPos.left + "px";
  flyer.style.top = startPos.top + "px";
  document.body.appendChild(flyer);

  // Move the floating emoji to the cart position
  setTimeout(function () {
    flyer.style.left = endPos.left + 20 + "px";
    flyer.style.top = endPos.top + "px";
    flyer.style.transform = "scale(0.3)";
    flyer.style.opacity = "0.2";
  }, 20);

  // When the animation finishes (after 0.7s), update the cart and bounce it
  setTimeout(function () {
    flyer.remove();

    cartCount = cartCount + 1;
    cartTotal = cartTotal + price;

    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("cart-total").innerText = cartTotal;
    document.getElementById("cart-message").innerText =
      productName + " ($" + price + ") was added to your cart!";

    // Trigger the blue pop animation on the cart box
    cartBox.classList.add("bump");
    setTimeout(function () {
      cartBox.classList.remove("bump");
    }, 250);
  }, 700);
}

// Function to filter products by category
function filterProducts(category, clickedButton) {
  let cards = document.getElementsByClassName("card");
  let buttons = document.getElementsByClassName("filter-btn");

  // Highlight the active button
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  clickedButton.classList.add("active");

  // Show or hide cards based on category
  for (let i = 0; i < cards.length; i++) {
    let cardCategory = cards[i].getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}