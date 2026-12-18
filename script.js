window.onload = function () {
    var seconds = 00;
    var milliseconds = 00;

    var appendMilliseconds = document.getElementById("milliseconds");
    var appendSeconds = document.getElementById("seconds");

    var buttonStart = document.getElementById("button-start");
    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById("button-reset");

    var Interval;

    buttonStart.onclick = function () {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 10);
    };

    buttonStop.onclick = function () {
        clearInterval(Interval);
    };

    buttonReset.onclick = function () {
        clearInterval(Interval);

        milliseconds = 0;
        seconds = 0;

        appendMilliseconds.textContent = "00";
        appendSeconds.textContent = "00";
    };

    function startTimer() {
        milliseconds++;

        appendMilliseconds.textContent =
            milliseconds < 10 ? "0" + milliseconds : milliseconds;

        if (milliseconds > 99) {
            seconds++;
            milliseconds = 0;

            appendSeconds.textContent =
                seconds < 10 ? "0" + seconds : seconds;

            appendMilliseconds.textContent = "00";
        }
    }
}