// Cart variables
let cartCount = 0;
let cartTotal = 0;

// Toggle mobile hamburger menu
function toggleMenu() {
  let navLinks = document.getElementById("nav-links");
  navLinks.classList.toggle("open");
}

// Close mobile menu when a link is tapped
function closeMenu() {
  let navLinks = document.getElementById("nav-links");
  navLinks.classList.remove("open");
}

// Add product to cart with flying photo thumbnail animation
function addToCart(productName, price, buttonElement) {
  let container = buttonElement.closest(".card, th");
  let imgElement = container.querySelector("img");
  let cartBox = document.getElementById("cart-box");

  let startPos = imgElement.getBoundingClientRect();
  let endPos = cartBox.getBoundingClientRect();

  // Create a flying thumbnail copy of the actual product photo
  let flyer = document.createElement("img");
  flyer.src = imgElement.src;
  flyer.className = "flying-img";
  flyer.style.left = startPos.left + startPos.width / 2 - 35 + "px";
  flyer.style.top = startPos.top + startPos.height / 2 - 35 + "px";
  document.body.appendChild(flyer);

  // Animate thumbnail toward the cart box
  requestAnimationFrame(function () {
    flyer.style.left = endPos.left + endPos.width / 2 - 15 + "px";
    flyer.style.top = endPos.top + endPos.height / 2 - 15 + "px";
    flyer.style.width = "30px";
    flyer.style.height = "30px";
    flyer.style.opacity = "0.25";
    flyer.style.transform = "rotate(12deg)";
  });

  // Update cart count, total, and bounce animation when flyer arrives
  setTimeout(function () {
    flyer.remove();

    cartCount = cartCount + 1;
    cartTotal = cartTotal + price;

    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("cart-total").innerText = cartTotal;
    document.getElementById("cart-message").innerText =
      productName + " ($" + price + ") was added to your cart!";

    cartBox.classList.add("bump");
    setTimeout(function () {
      cartBox.classList.remove("bump");
    }, 250);
  }, 700);
}

// Filter products by category
function filterProducts(category, clickedButton) {
  let cards = document.getElementsByClassName("card");
  let buttons = document.getElementsByClassName("filter-btn");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  clickedButton.classList.add("active");

  for (let i = 0; i < cards.length; i++) {
    let cardCategory = cards[i].getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      cards[i].style.display = "flex";
    } else {
      cards[i].style.display = "none";
    }
  }
}
