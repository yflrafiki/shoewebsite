// ========================
// Navbar toggle
// ========================
const menu = document.querySelector('#menu-bar');
const navbar = document.querySelector('.navbar');

menu?.addEventListener('click', () => {
  menu.classList.toggle('fa-times');
  navbar.classList.toggle('active');
});

// ========================
// Slider
// ========================
let slides = document.querySelectorAll('.slide-container');
let index = 0;

function next() {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}

function prev() {
  slides[index].classList.remove('active');
  index = (index - 1 + slides.length) % slides.length;
  slides[index].classList.add('active');
}

// ========================
// Featured image switching
// ========================
document.querySelectorAll('.featured-image-1').forEach(img => {
  img.addEventListener('click', () => {
    document.querySelector('.big-image-1').src = img.getAttribute('src');
  });
});

// ========================
// Supabase setup
// ========================
const SUPABASE_URL = "https://vkmgqoxqrliuxuitetec.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZrbWdxb3hxcmxpdXh1aXRldGVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxNTk4NTAsImV4cCI6MjA3NzczNTg1MH0.AgPWmdmhhDpi09El445X7bgvzXn7ZWN6nHUNPUPhrJY";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ========================
// Add to cart (Local only)
// ========================
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent double clicks

    const product = e.target.closest(".box") || e.target.closest(".content");
    if (!product) return;

    const title = product.querySelector("h3")?.innerText.trim() || "Unknown Shoe";
    const priceText = product.querySelector(".price")?.innerText.trim() || "";
    const priceMatch = priceText.match(/[\d.,]+/);
    const price = priceMatch ? parseFloat(priceMatch[0].replace(/,/g, "")) : 0;
    const image = product.querySelector("img")?.src || "";

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // ✅ Prevent duplicate item entries
    const exists = cart.find((item) => item.title === title);
    if (exists) {
      alert(`${title} is already in your cart.`);
      return;
    }

    cart.push({ title, price, image });
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`✅ ${title} added to your cart for ₵${price.toFixed(2)}!`);
  });
});

// ========================
// Checkout (Save to Supabase)
// ========================
async function placeOrder(name, phone, transactionId) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if (!name || !phone || !transactionId) {
    alert("Please fill all the required fields (name, phone, and transaction ID).");
    return;
  }

  const { error } = await supabase.from("orders").insert(
    cart.map((item) => ({
      shoe_title: item.title,
      shoe_image: item.image,
      customer_name: name,
      customer_phone: phone,
      transaction_id: transactionId,
      price: item.price,
    }))
  );

  if (error) {
    console.error("❌ Error placing order:", error);
    alert("Something went wrong placing your order. Try again.");
    return;
  }

  alert("✅ Your order has been placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "thankyou.html";
}

 // 🛒 Update Cart Count
      function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const countElement = document.getElementById("cart-count");
        if (countElement) {
          countElement.textContent = cart.length;
          countElement.style.display = cart.length > 0 ? "inline-block" : "none";
        }
      }

      // ➕ Add to Cart
      document.querySelectorAll(".btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();

          const content = e.target.closest(".content");
          if (!content) return;

          const title = content.querySelector("h3")?.innerText.trim() || "Unknown Shoe";
          const priceText = content.querySelector(".price")?.innerText.trim() || "0";
          const match = priceText.match(/[\d.,]+/);
          const price = match ? parseFloat(match[0]) : 0;
          const img = content.querySelector("img")?.src || "";

          let cart = JSON.parse(localStorage.getItem("cart")) || [];
          cart.push({ title, price, img });
          localStorage.setItem("cart", JSON.stringify(cart));

          updateCartCount();
          alert(`✅ ${title} added to cart for ₵${price.toFixed(2)}`);
        });
      });

      // Load on start
      updateCartCount();
