;/* =========================================================================
   MINI PRODUCT STORE — STARTER FILE (this is the one YOU work in)
   -------------------------------------------------------------------------
   The data and the empty function "skeletons" are given to you.
   Your job is to fill in each TODO so the store works.

   RULES:
   - Do NOT hardcode products in the HTML. Use the `products` array below.
   - Do NOT write addApple() / addBanana(). Write ONE function that
     works for ANY product.
   - Keep your code readable. Add short comments explaining your logic.

   TIP: Open the browser Console (F12) to see your errors while you work.
   ========================================================================= */


/* -------------------------------------------------------------------------
   1) DATA  (this part is done for you)
      An ARRAY of OBJECTS. Each object is one product.
   ------------------------------------------------------------------------- */
const products = [
  {
    name: "Garnier Bright Complete Vitamin C Serum Cleanser 100ml",
    price: 149,
    image: "images/pic1.jpg"
  },
  {
    name: "Garnier Micellar Cleansing Water Pink 400ml",
    price: 233,
    image: "images/pic2.jpg"
  },
  {
    name: "Cetaphil Gentle Skin Cleanser 118ml",
    price: 315,
    image: "images/pic3.jpg"
  },
  {
    name: "Celeteque DermoScience Hydration Facial Moisturizer 100ml",
    price: 325,
    image: "images/pic4.jpg"
  },
  {
    name: "L'Oréal Paris Glycolic Bright Instant Glowing Face Serum 15ml",
    price: 699,
    image: "images/pic5.jpg"
  },
  {
    name: "L'Oréal Paris Glycolic-Bright Anti-Dark Spot UV Fluid SPF50+",
    price: 899,
    image: "images/pic6.jpg"
  },
  {
    name: "Maybelline Sky High Mascara",
    price: 499,
    image: "images/pic7.jpg"
  },
  {
    name: "Maybelline Instant Age Rewind Eraser Concealer",
    price: 399,
    image: "images/pic8.jpg"
  },
  {
    name: "Belo SunExpert Dewy Essence Sunscreen SPF50 PA++++",
    price: 450,
    image: "images/pic9.jpg"
  },
  {
    name: "Luxe Organix Aqua Daily Sunscreen SPF50+ PA++++",
    price: 349,
    image: "images/pic10.jpg"
  }
];

// The cart changes over time, so total uses `let`.
const cart = [];
let total = 0;


/* -------------------------------------------------------------------------
   2) Get the empty containers from the page (done for you).
   ------------------------------------------------------------------------- */
const productListEl = document.getElementById("product-list");
const cartEl        = document.getElementById("cart");
const totalEl       = document.getElementById("total");


/* -------------------------------------------------------------------------
   FUNCTION #1 — createCard(product)
   Build and return ONE product card element for the given product.
   ------------------------------------------------------------------------- */
function createCard(product) {
  const card = document.createElement("div");
  card.className = "card";

  // TODO: Use a TEMPLATE LITERAL to put the product name, price,
  //       and an "Add to cart" <button> inside the card.
  //       Example shape: `<strong>${product.name}</strong> ...`
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p class="price">₱${product.price}</p>
    <button>Add to Cart</button>
`;// <-- replace this

  const button = card.querySelector("button");
  button.addEventListener("click", function (){
    addToCart(product);
  });

  // TODO: Find the button inside the card (querySelector),
  //       then addEventListener("click", ...) so clicking it
  //       calls addToCart(product).

  return card;
}


/* -------------------------------------------------------------------------
   FUNCTION #2 — renderProducts()
   Draw every product on the page using a `for` loop.
   ------------------------------------------------------------------------- */
function renderProducts() {
  productListEl.innerHTML = ""; // clear first
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const card = createCard(product);
    productListEl.appendChild(card);
  }

  // TODO: Write a `for` loop from 0 to products.length.
  //       For each product, call createCard(...) and appendChild it
  //       to productListEl.
}


/* -------------------------------------------------------------------------
   FUNCTION #3 — addToCart(product)
   Add the product to the cart array, then refresh the cart display.
   ------------------------------------------------------------------------- */
function addToCart(product) {

   cart.push(product);
   renderCart();
  // TODO: push the product into the `cart` array.
  // TODO: call renderCart() to update the screen.
}


/* -------------------------------------------------------------------------
   FUNCTION #4 — renderCart()
   Draw the cart items and the total.
   ------------------------------------------------------------------------- */
function renderCart() {
  cartEl.innerHTML = "";
  total = 0;

  if(cart.length === 0){
    cartEl.textContent = "Your cart is empty";
    totalEl.textContent = `Total: ₱${total}`;
    return;
  }

  cart.forEach(function(item){

    const li = document.createElement("li");

    li.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
            <strong>${item.name}</strong>
            <p>₱${item.price}</p>
        </div>
    `;

    cartEl.appendChild(li);

    total += item.price;
});
  totalEl.textContent = `Total: ₱${total}`;


  // TODO: Use an `if` statement. If cart.length === 0, show an
  //       "empty cart" message, set the total text to "Total: ₱0",
  //       then `return` early.

  // TODO: Use cart.forEach(...) to loop the cart. For each item:
  //         - create an <li>, set its textContent with a TEMPLATE LITERAL
  //           like `${item.name} — ₱${item.price}`
  //         - appendChild it to cartEl
  //         - add item.price to `total`

  // TODO: Show the final total using a template literal:
  //         totalEl.textContent = `Total: ₱${total}`;
}


/* -------------------------------------------------------------------------
   START THE APP (done for you) — runs your functions when the page loads.
   ------------------------------------------------------------------------- */
renderProducts();
renderCart();
