var cart = JSON.parse(localStorage.getItem("mmCart")) || [];

var addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        var name = button.getAttribute("data-name");
        var price = Number(button.getAttribute("data-price"));

        cart.push({name: name, price: price});
        localStorage.setItem("mmCart", JSON.stringify(cart));

        updateCartCount();
        alert(name + " added to your cart!");
    });
});
function updateCartCount() {
    var count = document.getElementById("cart-count");

    if (count) {
        count.innerHTML = cart.length;
    }
}


function showCart() {
    var cartArea = document.getElementById("cart-items");

    if (cartArea) {
        var total = 0;

        if (cart.length === 0) {
            cartArea.innerHTML = "<p>Your cart is empty. Go back and add some products.</p>";
        } else {
            cartArea.innerHTML = "";

            cart.forEach(function(item) {
                cartArea.innerHTML += '<div class="cart-row"><span>' +
                    item.name + '</span><strong>Rs. ' + item.price +
                    '</strong></div>';

                total = total + item.price;
            });
        }

        document.getElementById("total").innerHTML = "TOTAL: Rs. " + total;
    }
}
