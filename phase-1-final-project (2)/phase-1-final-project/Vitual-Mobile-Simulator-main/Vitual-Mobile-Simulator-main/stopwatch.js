var min = 0;
var sec = 0;
var msec = 0;
var minHeading = document.getElementById("min");
var secHeading = document.getElementById("sec");
var msecHeading = document.getElementById("msec");
var interval;

function timer() {
    msec++;
    msecHeading.innerHTML = msec < 10 ? "0" + msec : msec;
    
    if (msec >= 100) {
        sec++;
        secHeading.innerHTML = sec < 10 ? "0" + sec : sec;
        msec = 0;
    } 
    
    // Fixed: changed 'else if' to 'if' so minutes increment correctly 
    // exactly when seconds reach 60.
    if (sec >= 60) {
        min++;
        minHeading.innerHTML = min < 10 ? "0" + min : min;
        sec = 0;
        secHeading.innerHTML = "00";
    }
}

function start() {
    // Prevent multiple intervals from starting if button is clicked twice
    if (!interval) {
        interval = setInterval(timer, 10);
      
        if(window.parent && window.parent.showToast) {
            window.parent.showToast("Stopwatch Started");
        }
    }
}

function stop() {
    clearInterval(interval);
    interval = null;
    if(window.parent && window.parent.showToast) {
        window.parent.showToast("Stopwatch Paused");
    }
}

function reset() {
    min = 0;
    sec = 0;
    msec = 0;
    minHeading.innerHTML = "00";
    secHeading.innerHTML = "00";
    msecHeading.innerHTML = "00";
    stop();
    
 
    var lapList = document.getElementById("laps");
    if (lapList) lapList.innerHTML = "";
    
    if(window.parent && window.parent.showToast) {
        window.parent.showToast("Stopwatch Reset");
    }
}

function lap() {
  
    var format = (num) => num < 10 ? "0" + num : num;
    var lapTime = format(min) + ":" + format(sec) + ":" + format(msec);
    
    var li = document.createElement("li");
    li.innerText = "Lap: " + lapTime;
    
    var lapContainer = document.getElementById("laps");
    if (lapContainer) {
        lapContainer.appendChild(li);
        if(window.parent && window.parent.showToast) {
            window.parent.showToast("Lap Recorded!");
        }
    }
}