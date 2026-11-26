const fontSizeSelect = document.getElementById("fontSizeSelect");
const bgColorSelect = document.getElementById("bgColorSelect");
const showButton = document.getElementById("showButton");
const hideButton = document.getElementById("hideButton");

const noticeCard = document.getElementById("noticeCard");
const previewText = document.getElementById("previewText");
const extraDetails = document.getElementById("extraDetails");

function changeFontSize() {
    previewText.style.fontSize = fontSizeSelect.value;
    console.log("Νέο μέγεθος:", fontSizeSelect.value);
}

function changeBackgroundColor() {
    noticeCard.style.backgroundColor = bgColorSelect.value;
    console.log("Νέο χρώμα κάρτας:", bgColorSelect.value);
}

function showDetails() {
    extraDetails.style.display = "block";
}

function hideDetails() {
    extraDetails.style.display = "none";
}

fontSizeSelect.addEventListener("change", changeFontSize);
bgColorSelect.addEventListener("change", changeBackgroundColor);
showButton.addEventListener("click", showDetails);
hideButton.addEventListener("click", hideDetails);
