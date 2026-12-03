let time = 25 * 60;
let running = null;
let stars = Number(localStorage.getItem("stars")) || 0;
let isBreak = false;

const timer = document.getElementById("timer");
const status = document.getElementById("status");
const sky = document.getElementById("sky");

function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function showStars() {
    document.getElementById("count").textContent = stars;
    sky.innerHTML = "";

for (let i = 0; i < Math.min(stars, 300); i++) {
    let star = document.createElement("span");
    star.textContent = "✦";
    star.className = "star";
    star.style.left = (10 + (i * 37) % 79.97) + "%";
    star.style.top = (10 + (i * 23) % 79.97) + "%";
    sky.appendChild(star);
}
let lines = '<svg width="100%" height="100%" style="position:absolute; inset:0; pointer-events:none;">';

for (let i = 1; i < Math.min(stars, 30); i++) {
    let x1 = 10 + ((i - 1) * 37) % 79.97;
    let y1 = 10 + ((i - 1) * 23) % 79.97;
    let x2 = 10 + (i * 37) % 79.97;
    let y2 = 10 + (i * 23) % 79.97;

    lines += `<line x1="${x1}%" y1="${y1}%"
    x2="${x2}%" y2="${y2}%"
    stroke="currentColor" stroke-width="1"
    opacity="0.3"/>`;
}

sky.insertAdjacentHTML("afterbegin", lines + "</svg>");

    if (stars > 0) {
        document.getElementById("message").textContent =
            "Your sky is growing.";
    }
}

document.getElementById("start").onclick = function() {
    if (running !== null) return;

    status.textContent = isBreak ? "Take a break" : "Focus";

    running = setInterval(function() {
        time--;
        updateTimer();

        if (time === 0) {
            clearInterval(running);
            running = null;

            if (!isBreak) {
                stars++;
                localStorage.setItem("stars", stars);
                showStars();
                isBreak = true;
                time = 5 * 60;
                status.textContent = "Time for a break";
            } else {
                isBreak = false;
                time = 25 * 60;
                status.textContent = "Ready to focus";
            }

            updateTimer();
        }
    }, 1000);
};

document.getElementById("pause").onclick = function() {
    clearInterval(running);
    running = null;
    status.textContent = "Paused";
};

document.getElementById("reset").onclick = function() {
    clearInterval(running);
    running = null;
    isBreak = false;
    time = 25 * 60;
    status.textContent = "Ready to focus";
    updateTimer();
};

document.getElementById("day").onclick = function() {
    document.body.classList.remove("night");
};

document.getElementById("night").onclick = function() {
    document.body.classList.add("night");
};

showStars();
let clockMode = false;

function showClock() {
    let now = new Date();

    timer.textContent = now.toLocaleTimeString(
        "en-GB", {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

    status.textContent = now.toLocaleDateString(
        "en-US", {
            weekday: "long",
            month: "long",
            day: "numeric"
        }
    );
}

document.getElementById("idle").onclick = function() {
    clockMode = !clockMode;

    if (clockMode) {
        clearInterval(running);
        running = null;
        showClock();
        this.textContent = "Timer";
    } else {
        updateTimer();
        status.textContent = "Ready to focus";
        this.textContent = "Clock";
    }

    document.getElementById("start").disabled = clockMode;
    document.getElementById("pause").disabled = clockMode;
    document.getElementById("reset").disabled = clockMode;
};

setInterval(function() {
    if (clockMode) {
        showClock();
    }
}, 1000);