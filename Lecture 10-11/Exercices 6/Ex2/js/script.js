const priceInput = document.getElementById("priceInput");
const quantityInput = document.getElementById("quantityInput");
const calcButton = document.getElementById("calcButton");

const subtotalText = document.getElementById("subtotalText");
const shippingText = document.getElementById("shippingText");
const finalTotalText = document.getElementById("finalTotalText");

// Συνάρτηση υπολογισμού αξίας προϊόντων
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

function calculateOrder() {
    // Καθαρισμός προηγούμενων μηνυμάτων
    subtotalText.textContent = "";
    shippingText.textContent = "";
    finalTotalText.textContent = "";

    // Έλεγχος άδειων πεδίων
    if (priceInput.value.trim() === "" || quantityInput.value.trim() === "") {
        subtotalText.textContent = "Συμπλήρωσε και τα δύο πεδία.";
        subtotalText.style.color = "#b71c1c";
        return;
    }

    const price = Number(priceInput.value);
    const quantity = Number(quantityInput.value);

    // Έλεγχος τιμής (πεπερασμένος θετικός αριθμός)
    if (!Number.isFinite(price) || price <= 0) {
        subtotalText.textContent = "Δώσε έγκυρη θετική τιμή τεμαχίου.";
        subtotalText.style.color = "#b71c1c";
        return;
    }

    // Έλεγχος πλήθους (θετικός ακέραιος)
    if (!Number.isInteger(quantity) || quantity <= 0) {
        subtotalText.textContent = "Δώσε θετικό ακέραιο αριθμό για το πλήθος.";
        subtotalText.style.color = "#b71c1c";
        return;
    }

    // Υπολογισμοί
    const subtotal = calculateSubtotal(price, quantity);
    let shipping;

    if (subtotal >= 25) {
        shipping = 0;
    } else {
        shipping = 3;
    }

    const finalTotal = subtotal + shipping;

    // Εμφάνιση με 2 δεκαδικά ψηφία
    subtotalText.style.color = "#222222";
    subtotalText.textContent = "Αξία προϊόντων: " + subtotal.toFixed(2) + " €";

    if (shipping === 0) {
        shippingText.textContent = "Μεταφορικά: 0.00 € (Δωρεάν!)";
    } else {
        shippingText.textContent = "Μεταφορικά: " + shipping.toFixed(2) + " €";
    }

    finalTotalText.textContent = "Τελικό Σύνολο: " + finalTotal.toFixed(2) + " €";
    console.log("Υποσύνολο:", subtotal, "Μεταφορικά:", shipping, "Σύνολο:", finalTotal);
}

calcButton.addEventListener("click", calculateOrder);
