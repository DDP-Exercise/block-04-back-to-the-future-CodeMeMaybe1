"use strict";
//digital view
// get element
const DIGITAL_CLOCK = document.getElementById("digitalClock");

//update digital clock
function updateDigitalClock(time) {

    let HOURS = time.getHours();
    let MINUTES = time.getMinutes();
    let SECONDS = time.getSeconds();

    // add 0 if needed
    if (HOURS < 10) {
        HOURS = "0" + HOURS;
    }

    if (MINUTES < 10) {
        MINUTES = "0" + MINUTES;
    }

    if (SECONDS < 10) {
        SECONDS = "0" + SECONDS;
    }

    // show time
    DIGITAL_CLOCK.textContent = HOURS + ":" + MINUTES + ":" + SECONDS;
}