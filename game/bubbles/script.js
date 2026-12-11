"use strict";

window.addEventListener("load", function(){
    randomizeBubbles();
});

var b1 = document.getElementById("bubble1");
var b2 = document.getElementById("bubble2");
var b3 = document.getElementById("bubble3");
var b4 = document.getElementById("bubble4");
var b5 = document.getElementById("bubble5");
var b6 = document.getElementById("bubble6");
var b7 = document.getElementById("bubble7");
var word = document.getElementById("word");
var scoreElement = document.getElementById("score");
globalThis.score = 0;
const sources = [
    "aku.png",
    "anda.png",
    "dia.png",
    "ia.png",
    "kami.png",
    "kamu.png",
    "kita.png",
    "mereka.png",
    "saya.png",
];
const words = {
    me:[
        "aku.png",
        "saya.png",
    ],
    i:[
        "aku.png",
        "saya.png",
    ],
    you:[
        "kamu.png",
        "anda.png",
    ],
    he:[
        "dia.png",
        "ia.png",
    ],
    she:[
        "dia.png",
        "ia.png",
    ],
    it:[
        "dia.png",
        "ia.png",
    ],
    we:[
        "kami.png",
        "kita.png",
    ],
    us:[
        "kami.png",
        "kita.png",
    ],
    they:[
        "mereka.png",
    ],
};
const wordsArray = Object.keys(words);
globalThis.inPlay = [];

// bubbles can be 13-70 percent from top, and 3-80 percent from left
function randomizeBubbles() {
    // randomize location
    b1.style.top = `${String(randomNumber(13, 70))}%`;
    b1.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b1);) {
        b1.style.top = `${String(randomNumber(13, 70))}%`;
        b1.style.left = `${String(randomNumber(3, 80))}%`;
    }
    b2.style.top = `${String(randomNumber(13, 70))}%`;
    b2.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b2);) {
        b2.style.top = `${String(randomNumber(13, 70))}%`;
        b2.style.left = `${String(randomNumber(3, 80))}%`;
    }
    b3.style.top = `${String(randomNumber(13, 70))}%`;
    b3.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b3);) {
        b3.style.top = `${String(randomNumber(13, 70))}%`;
        b3.style.left = `${String(randomNumber(3, 80))}%`;
    }
    b4.style.top = `${String(randomNumber(13, 70))}%`;
    b4.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b4);) {
        b4.style.top = `${String(randomNumber(13, 70))}%`;
        b4.style.left = `${String(randomNumber(3, 80))}%`;
    }
    b5.style.top = `${String(randomNumber(13, 70))}%`;
    b5.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b5);) {
        b5.style.top = `${String(randomNumber(13, 70))}%`;
        b5.style.left = `${String(randomNumber(3, 80))}%`;
    }
    b6.style.top = `${String(randomNumber(13, 70))}%`;
    b6.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b6);) {
        b6.style.top = `${String(randomNumber(13, 70))}%`;
        b6.style.left = `${String(randomNumber(3, 80))}%`;
    }
    b7.style.top = `${String(randomNumber(13, 70))}%`;
    b7.style.left = `${String(randomNumber(3, 80))}%`;
    for (let i = 0; doNotTouch(b7);) {
        b7.style.top = `${String(randomNumber(13, 70))}%`;
        b7.style.left = `${String(randomNumber(3, 80))}%`;
    }
    // randomize word on bubbles
    globalThis.inPlay = [];
    var random = randomNumber(0, sources.length);
    b1.setAttribute("src", sources[random]);
    inPlay.push(b1.getAttribute("src"));
    var random = randomNumber(0, sources.length);
    b2.setAttribute("src", sources[random]);
    inPlay.push(b2.getAttribute("src"));
    var random = randomNumber(0, sources.length);
    b3.setAttribute("src", sources[random]);
    inPlay.push(b3.getAttribute("src"));
    var random = randomNumber(0, sources.length);
    b4.setAttribute("src", sources[random]);
    inPlay.push(b4.getAttribute("src"));
    var random = randomNumber(0, sources.length);
    b5.setAttribute("src", sources[random]);
    inPlay.push(b5.getAttribute("src"));
    var random = randomNumber(0, sources.length);
    b6.setAttribute("src", sources[random]);
    inPlay.push(b6.getAttribute("src"));
    var random = randomNumber(0, sources.length);
    b7.setAttribute("src", sources[random]);
    inPlay.push(b7.getAttribute("src"));
    // show new word
    globalThis.thisWord = randomNumber(0, wordsArray.length);
    globalThis.thisWord = wordsArray[thisWord];
    word.textContent = thisWord;
}

function randomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * max) + min;
}

function isTouching(fixed, target) {
    const rectFixed = fixed.getBoundingClientRect();
    const rectTarget = target.getBoundingClientRect();
    const isSeparate = (
        rectFixed.right <= rectTarget.left ||
        rectFixed.left >= rectTarget.right ||
        rectFixed.bottom <= rectTarget.top ||
        rectFixed.top >= rectTarget.bottom
    );
    return !isSeparate;
}

function doNotTouch(current) {
    if (current == b1) return (isTouching(current, b2) || isTouching(current, b3) || isTouching(current, b4) || isTouching(current, b5) || isTouching(current, b6) || isTouching(current, b7));
    if (current == b2) return (isTouching(current, b1) || isTouching(current, b3) || isTouching(current, b4) || isTouching(current, b5) || isTouching(current, b6) || isTouching(current, b7));
    if (current == b3) return (isTouching(current, b1) || isTouching(current, b2) || isTouching(current, b4) || isTouching(current, b5) || isTouching(current, b6) || isTouching(current, b7));
    if (current == b4) return (isTouching(current, b1) || isTouching(current, b2) || isTouching(current, b3) || isTouching(current, b5) || isTouching(current, b6) || isTouching(current, b7));
    if (current == b5) return (isTouching(current, b1) || isTouching(current, b2) || isTouching(current, b3) || isTouching(current, b4) || isTouching(current, b6) || isTouching(current, b7));
    if (current == b6) return (isTouching(current, b1) || isTouching(current, b2) || isTouching(current, b3) || isTouching(current, b4) || isTouching(current, b5) || isTouching(current, b7));
    if (current == b7) return (isTouching(current, b1) || isTouching(current, b2) || isTouching(current, b3) || isTouching(current, b4) || isTouching(current, b5) || isTouching(current, b6));
    // return (isTouching(current, b1) || isTouching(current, b2) || isTouching(current, b3) || isTouching(current, b4) || isTouching(current, b5) || isTouching(current, b6) || isTouching(current, b7));
}

function clicked(thisElement) {
    // check if correct and update score + play audio
    var answers = words[globalThis.thisWord];
    var thisSource = thisElement.getAttribute("src");
    if (answers.includes(thisSource)) {
        audio(1);
        globalThis.score = globalThis.score + 1;
    } else {
        audio(0);
        globalThis.score = globalThis.score - 1;
    }
    scoreElement.textContent = globalThis.score;
    thisElement.style.top = "371%";
    thisElement.style.left = "371%";
    /*
    // remove item from list and check if completed
    const thisIndex = inPlay.indexOf(thisSource);
    inPlay.splice(thisIndex, 1);
    //console.log(inPlay);
    //console.log(answers);
    var noneLeft = 0;
    for (let i = 0; i < answers.length; i++) { // repeat for each item in answers
        var cur = answers[i];
        //console.log(cur);
        if (inPlay.includes(cur)) noneLeft++;
        //console.log(inPlay);
    }
    if (noneLeft == 2) console.log("none left");
    */
}

function audio(toPlay) { // in the parameter, 0 is for incorrect, 1 is for correct, and 2 is for ascending
    if (toPlay == true) toPlay = "correct.mp3";
    if (toPlay == false) toPlay = "incorrect.mp3";
    if (toPlay == 2) toPlay = "ascend.wav";
    const audio = new Audio(`../audio/${toPlay}`);
    audio.play();
}