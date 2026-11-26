const labInput = document.getElementById("labGrade");
const examInput = document.getElementById("examGrade");
const evaluateBtn = document.getElementById("evaluateBtn");

const outcomeBox = document.getElementById("outcomeBox");
const avgText = document.getElementById("avgText");
const statusText = document.getElementById("statusText");

function calculateAverage(a, b) {
    return (a + b) / 2;
}

function evaluateGrades() {
    // 1. Έλεγχος άδειων πεδίων
    if (labInput.value.trim() === "" || examInput.value.trim() === "") {
        avgText.textContent = "";
        statusText.textContent = "Συμπλήρωσε και τους δύο βαθμούς.";
        outcomeBox.style.backgroundColor = "#fdecea";
        outcomeBox.style.borderColor = "#e57373";
        outcomeBox.style.color = "#b71c1c";
        return;
    }

    const lab = Number(labInput.value);
    const exam = Number(examInput.value);

    // 2. Έλεγχος αν είναι έγκυροι αριθμοί από 0 έως 10
    if (!Number.isFinite(lab) || !Number.isFinite(exam) || lab < 0 || lab > 10 || exam < 0 || exam > 10) {
        avgText.textContent = "";
        statusText.textContent = "Οι βαθμοί πρέπει να είναι αριθμοί από 0 έως 10.";
        outcomeBox.style.backgroundColor = "#fdecea";
        outcomeBox.style.borderColor = "#e57373";
        outcomeBox.style.color = "#b71c1c";
        return;
    }

    // 3. Υπολογισμός μέσου όρου & έλεγχος επιτυχίας με &&
    const average = calculateAverage(lab, exam);
    avgText.textContent = "Μέσος Όρος: " + average.toFixed(2);

    if (average >= 5 && exam >= 5) {
        statusText.textContent = "Αποτέλεσμα: Επιτυχία!";
        outcomeBox.style.backgroundColor = "#e8f5e9";
        outcomeBox.style.borderColor = "#66bb6a";
        outcomeBox.style.color = "#1b5e20";
    } else {
        statusText.textContent = "Αποτέλεσμα: Αποτυχία (απαιτείται Μ.Ο. ≥ 5 και Εξέταση ≥ 5).";
        outcomeBox.style.backgroundColor = "#fff3e0";
        outcomeBox.style.borderColor = "#ffb74d";
        outcomeBox.style.color = "#e65100";
    }

    console.log("Εργαστήριο:", lab, "Εξέταση:", exam, "Μ.Ο.:", average.toFixed(2));
}

evaluateBtn.addEventListener("click", evaluateGrades);
