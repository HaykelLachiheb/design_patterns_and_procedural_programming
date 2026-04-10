// Procedural Shopping Cart Implementation
// Global cart array
var cart = [];

// Add item to cart
function addItem(name, quantity, price) {
    cart.push({ name: name, quantity: quantity, price: price });
}

// View all items and total price
function viewCart() {
    if (cart.length === 0) {
        console.log("Cart is empty.");
        return;
    }
    var total = 0;
    cart.forEach(function(item) {
        var itemTotal = item.quantity * item.price;
        total += itemTotal;
        console.log(item.name + " (x" + item.quantity + ") - " + itemTotal.toFixed(2) + " TND");
    });
    console.log("Total: " + total.toFixed(2) + " TND");
}

// Remove item by name
function removeItem(name) {
    cart = cart.filter(function(item) {
        return item.name !== name;
    });
}

// Clear all items
function clearCart() {
    cart = [];
}

// Example usage (uncomment to test):
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();
removeItem("Apple");
viewCart();
clearCart();
viewCart();
