"use strict";
//analoge view
// get elements
const HOUR_HAND = document.querySelector(".hour");
const MINUTE_HAND = document.querySelector(".minute");
const SECOND_HAND = document.querySelector(".second");

//update analogue clock
function updateAnalogClock(time) {

    const SECONDS = time.getSeconds();
    const MINUTES = time.getMinutes();
    const HOURS = time.getHours();

    // calculate rotation
    const SECONDS_DEG = SECONDS * 6;
    const MINUTES_DEG = MINUTES * 6 + SECONDS * 0.1;
    const HOURS_DEG = (HOURS % 12) * 30 + MINUTES * 0.5;

    // apply rotation
    SECOND_HAND.style.transform = "translateX(-50%) rotate(" + SECONDS_DEG + "deg)";
    MINUTE_HAND.style.transform = "translateX(-50%) rotate(" + MINUTES_DEG + "deg)";
    HOUR_HAND.style.transform = "translateX(-50%) rotate(" + HOURS_DEG + "deg)";
}