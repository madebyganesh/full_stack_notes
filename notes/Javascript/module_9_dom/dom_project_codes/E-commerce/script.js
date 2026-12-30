
let cart = [];


function addToCart(name, price) {

    cart.push({ name, price });

    displayCart();
}



function displayCart() {

    let cartdiv = document.getElementById("cart");

    cartdiv.innerHTML = "<h3>Cart Items</h3>";

    if (cart.length === 0) {

        cartdiv.innerHTML = "<p>Cart is empty</p>";

        return;
    }

    cart.forEach(item => {

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `<span>${item.name}</span>
                         <span>₹${item.price}</span>`;

        cartdiv.appendChild(div);

    });
}


// Buy Now function
function buyNow(productname) {

    let confirmbuy = confirm(
        "Do you want to place order for " + productname + "?"
    );

    if (confirmbuy) {

        sendToWhatsApp("Product: " + productname);

    }
}


// Place Order function
function placeOrder() {

    if (cart.length === 0) {

        alert("Cart is empty");

        return;
    }

    let confirmorder = confirm(
        "Do you want to confirm the order?"
    );

    if (confirmorder) {

        let orderdetail = "Hello, my order is booked:\n\n";

        cart.forEach(item => {

            orderdetail += "- " + item.name +
                           " (₹" + item.price + ")\n";

        });

        sendToWhatsApp(orderdetail);

        cart = [];

        displayCart();

    }
}


// Send order to WhatsApp
function sendToWhatsApp(message) {

    let phoneNumber = "918591550184";

    let url = "https://wa.me/" + phoneNumber +
              "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

}
