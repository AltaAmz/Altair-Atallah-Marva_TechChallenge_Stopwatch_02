let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let running = false;
let timer;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const laps = document.getElementById("laps");

function formatTime(num){
    return num < 10 ? "0" + num : num;
}

function updateDisplay(){
    display.innerHTML = 
        `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}`;
}

function startStopwatch(){
    if(!running){
        running = true;
        startBtn.textContent = "Pause";
        timer = setInterval(() => {
            milliseconds++;

            if(milliseconds > 99){
                milliseconds = 0;
                seconds++;
            }

            if(seconds > 59){
                seconds = 0;
                minutes++;
            }

            if(minutes > 59){
                minutes = 0;
                hours++;
            }

            updateDisplay();
        },10);
    }else{
        running = false;
        startBtn.textContent = "Start";
        clearInterval(timer);
    }
}

function resetStopwatch(){
    running = false;
    clearInterval(timer);
    milliseconds = seconds = minutes = hours = 0;
    startBtn.textContent = "Start";
    laps.innerHTML = "";
    updateDisplay();
}

function addLap(){
    if(!running) return;

    const lapTime = display.innerText;
    const lapItem = document.createElement("div");
    lapItem.classList.add("lap-item");
    lapItem.innerText = `Lap ${laps.children.length + 1} - ${lapTime}`;
    laps.prepend(lapItem);
}

startBtn.addEventListener("click", startStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", addLap);

updateDisplay();