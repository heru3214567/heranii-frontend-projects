const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const stopBtn = document.getElementById("stopBtn");
const countLabel = document.getElementById("countlabel");

let count = 0;
let intervalId = null;

function updateDisplay() {
    countLabel.textContent = count;
}

decreaseBtn.onclick = function () {
    count--;
    updateDisplay();
};


resetBtn.onclick = function () {
    count = 0;
    updateDisplay();

    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
};


stopBtn.onclick = function () {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
};

increaseBtn.onclick = function () {
    if (intervalId === null) {
        intervalId = setInterval(function () {
            count++;
            updateDisplay();
        }, 1000);
    }
};