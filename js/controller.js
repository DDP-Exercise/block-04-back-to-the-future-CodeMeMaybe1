"use strict";
/*******************************************************
 *     Back to the Future - 100p
 *
 *     Marty! Marty can you read me? This is Doc Brown,
 *     im messaging you from the Year of 1955!
 *
 *     The Flux Capacitor worked and I traveled back in time!
 *     I don't have time to explain all the details, but
 *     time itself is of the essence Marty! As proud as I am
 *     of my achievement, it seems like I can't come back to
 *     the future. At least not without your help!
 *
 *     Do you remember the Wrist-watch I gave you? You need
 *     to sync its hands to match the digital clock of the
 *     Delorean! Only when they are perfectly in sync, the
 *     Flux Capacitor can bring me back to 1985!
 *
 *     I think it's best to create a model first, which keeps
 *     track of the true time. Once we got that, we can sync
 *     the two clocks in separate views. Yours, analogue and
 *     animated, mine digital. Use this controller file to
 *     glue everything together!
 *
 *     Our clocks should be synced in no-time! Got it?
 *     No - Time! *laughs nervously*. Unfortunatley, I only
 *     have enough fuel for one ride. So we need to be 100%
 *     certain that it works. I'd suggest you add a button somewhere
 *     that saves the current time into the localStorage.
 *
 *     Now hurry Marty! Or I will be stuck in the past forever!
 *
 *     Doc Brown - 1955-11-05
 *******************************************************/

// HINT:
// setInterval(functionName, 1000); will call functionName() every 1000 miliseconds.

//update both clocks
function updateClocks() {
    const NOW = getCurrentTime();

    updateAnalogClock(NOW);
    updateDigitalClock(NOW);
}

// update clocks every second
setInterval(updateClocks, 1000);

// start clock
updateClocks();

// get button
const SAVE_BUTTON = document.getElementById("saveTime");
const OUTPUT = document.getElementById("savedOutput");
const MEME_BOX = document.getElementById("memeBox");

// click event
SAVE_BUTTON.addEventListener("click", function () {
    const NOW = getCurrentTime();

    const TIME_STRING = NOW.toLocaleTimeString();

    localStorage.setItem("savedTime", TIME_STRING);

    OUTPUT.textContent = "Saved: " + TIME_STRING;

    // show meme + text
    MEME_BOX.style.display = "block";

    // hide after 4,5 seconds
    setTimeout(function () {
        MEME_BOX.style.display = "none";
    }, 4500);
});

// to see save time
const SAVED_TIME = localStorage.getItem("savedTime");

if (SAVED_TIME) {
    console.log("saved time:", SAVED_TIME);
}