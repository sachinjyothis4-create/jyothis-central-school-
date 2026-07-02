// =====================================
// GOOGLE APPS SCRIPT URL
// =====================================

const API_URL =
"https://script.google.com/macros/s/AKfycbz6Q7LpP-nj8EuGeDm1QihDKyHYeG1zNiOsr8EinE-O66ZKyvK9zgcXwGQsabXUJqO2GA/exec";


// =====================================
// LIVE CLOCK
// =====================================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString("en-IN", {
            hour12: true
        });

}

setInterval(updateClock, 1000);
updateClock();


// =====================================
// SCORE ANIMATION
// =====================================

function animateValue(id, value) {

    const el = document.getElementById(id);

    if (!el) return;

    if (el.innerHTML != value) {

        el.classList.add("score-update");

        setTimeout(() => {
            el.classList.remove("score-update");
        }, 400);

    }

    el.innerHTML = value ?? 0;

}


// =====================================
// UPDATE RESULT CARD
// =====================================

function updateResult(index, result) {

    if (!result) return;

    document.getElementById("cat" + index).innerHTML =
        result.Category || "-";

    document.getElementById("event" + index).innerHTML =
        result.Event || "-";

    document.getElementById("first" + index).innerHTML =
        result.First || "-";

    document.getElementById("second" + index).innerHTML =
        result.Second || "-";

    document.getElementById("third" + index).innerHTML =
        result.Third || "-";

}


// =====================================
// LOAD DASHBOARD
// =====================================

async function loadDashboard() {

    try {

        const response = await fetch(API_URL + "?t=" + Date.now());

        const data = await response.json();


        // ==========================
        // HOUSE SCORES
        // ==========================

        animateValue("blueScore", data.scores?.Blue);
        animateValue("greenScore", data.scores?.Green);
        animateValue("redScore", data.scores?.Red);
        animateValue("yellowScore", data.scores?.Yellow);


        
        // ==========================
        // RESULTS
        // ==========================

        if (Array.isArray(data.results)) {

            updateResult(1, data.results[0]);
            updateResult(2, data.results[1]);
            updateResult(3, data.results[2]);

        }

    }

    catch (error) {

        console.error("Dashboard Error:", error);

    }

}


// =====================================
// AUTO REFRESH
// =====================================

loadDashboard();

setInterval(loadDashboard, 5000);