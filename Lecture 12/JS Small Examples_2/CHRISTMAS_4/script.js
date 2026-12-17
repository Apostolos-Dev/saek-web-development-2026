
function createCard() {

    let wish = document.getElementById("wish").value;
    let color = document.getElementById("color").value;
    let decoration = document.getElementById("decoration").value;
    document.getElementById("title").innerHTML = wish;
    document.getElementById("image").innerHTML = decoration;
    document.getElementById("card").style.backgroundColor = color;

}
