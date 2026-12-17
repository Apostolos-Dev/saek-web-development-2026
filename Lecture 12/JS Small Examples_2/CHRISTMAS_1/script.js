
function showWish() {

    let wishes = [
        "Καλά Χριστούγεννα με υγεία και αγάπη!",
        "Εύχομαι το νέο έτος να φέρει χαρά!",
        "Όμορφες γιορτές γεμάτες χαμόγελα!",
        "Η μαγεία των Χριστουγέννων να είναι πάντα κοντά σας!"
    ];

    let randomNumber = Math.floor(Math.random() * wishes.length);

    document.getElementById("wish").innerHTML =
        wishes[randomNumber];

}

function changeColor() {

    let colors = ["#ffebee", "#e8f5e9", "#fff3e0", "#e3f2fd"];

    let randomNumber = Math.floor(Math.random() * colors.length);

    document.querySelector(".card").style.backgroundColor =
        colors[randomNumber];

}
