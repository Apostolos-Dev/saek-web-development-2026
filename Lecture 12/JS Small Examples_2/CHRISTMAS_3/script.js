
function decorate() {

    let number = Number(document.getElementById("number").value);

    let color = document.getElementById("color").value;

    let shape = document.getElementById("shape").value;

    let decoration = "";

    if (shape == "ball") {
        decoration = color;
    }
    else {
        decoration = "⭐";
    }

    let result = "🎄 ";

    if (number >= 1 && number <= 10) {

        for (let i = 1; i <= number; i++) {

            result = result + decoration + " ";

        }

        document.getElementById("decorations").innerHTML = result;

        document.getElementById("message").innerHTML =
            "Έβαλες " + number + " στολίδια στο δέντρο!";

    }
    else {

        document.getElementById("message").innerHTML =
            "Δώσε έναν αριθμό από 1 έως 10!";

    }

}
