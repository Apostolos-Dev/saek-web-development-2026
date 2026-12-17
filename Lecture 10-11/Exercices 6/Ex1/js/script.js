const nameInput = document.getElementById("visitorName");
const ageInput = document.getElementById("visitorAge");
const checkButton = document.getElementById("checkButton");
const result = document.getElementById("result");

function checkEntry() {
    const name = nameInput.value.trim();

    // 1. Έλεγχος άδειου ονόματος
    if (name === "") {
        result.textContent = "Γράψε πρώτα το όνομά σου.";
        result.style.color = "#b71c1c";
        result.style.backgroundColor = "#fdecea";
        return;
    }

    // 2. Έλεγχος άδειας ηλικίας
    if (ageInput.value.trim() === "") {
        result.textContent = "Συμπλήρωσε την ηλικία σου.";
        result.style.color = "#b71c1c";
        result.style.backgroundColor = "#fdecea";
        return;
    }

    // 3. Μετατροπή σε αριθμό και έλεγχος εγκυρότητας
    const age = Number(ageInput.value);
    if (!Number.isInteger(age) || age <= 0) {
        result.textContent = "Δώσε θετικό ακέραιο αριθμό για την ηλικία.";
        result.style.color = "#b71c1c";
        result.style.backgroundColor = "#fdecea";
        return;
    }

    // 4. Απόφαση με if / else
    if (age >= 18) {
        result.textContent = "Καλώς ήρθες, " + name + "! Επιτρέπεται η είσοδος.";
        result.style.color = "#1b5e20";
        result.style.backgroundColor = "#e8f5e9";
    } else {
        result.textContent = "Γεια σου, " + name + ". Απαιτείται συνοδεία ενήλικα.";
        result.style.color = "#e65100";
        result.style.backgroundColor = "#fff3e0";
    }

    console.log("Έλεγχος για:", name, "Ηλικία:", age);
}

checkButton.addEventListener("click", checkEntry);
