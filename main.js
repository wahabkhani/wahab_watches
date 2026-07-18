// Navbar Load
fetch("navbar.html")
.then(response => response.text())
.then(data => {
    document.getElementById("navbar").innerHTML = data;
});

// Footer Load
fetch("footer.html")
.then(response => response.text())
.then(data => {
    document.getElementById("footer").innerHTML = data;
});
// Add to Cart Functionality
document.addEventListener("DOMContentLoaded", () => {
    // Tamam buttons ko select karna
    const cartButtons = document.querySelectorAll(".add-to-cart");

    cartButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            // Jis card par click hua, uska title (watch name) nikalna
            const productCard = event.target.closest(".product-card");
            const productName = productCard.querySelector("h3").innerText;

            // Ek badiya sa popup alert dikhana
            alert(`🛒 ${productName} has been added to your cart successfully!`);
        });
    });
});
// Contact Form Submission Handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Page reload rokne ke liye
        const userName = document.getElementById('name').value;
        alert(`Thank you, ${userName}! Your message has been received by Wahab Watches team.`);
        contactForm.reset(); // Fields clear karne ke liye
    });
}