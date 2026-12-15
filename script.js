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
