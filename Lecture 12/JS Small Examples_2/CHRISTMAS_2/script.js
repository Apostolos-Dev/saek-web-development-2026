
function changeLights() {

    let colors = ["🔴", "🟡", "🔵", "🟢", "🟣"];

    let result = "";

    for (let i = 1; i <= 5; i++) {

        let number = Math.floor(Math.random() * colors.length);

        result = result + colors[number] + " ";

    }

    document.getElementById("lights").innerHTML = result;

}
