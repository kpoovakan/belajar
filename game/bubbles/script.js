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
var score = 0;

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

// bubbles can be 13-70 percent from top, and 3-80 percent from left
function randomizeBubbles() {
    // randomize location
    b1.style.top = `${String(randomNumber(13, 70))}%`;
    b1.style.left = `${String(randomNumber(3, 80))}%`;
    b2.style.top = `${String(randomNumber(13, 70))}%`;
    b2.style.left = `${String(randomNumber(3, 80))}%`;
    b3.style.top = `${String(randomNumber(13, 70))}%`;
    b3.style.left = `${String(randomNumber(3, 80))}%`;
    b4.style.top = `${String(randomNumber(13, 70))}%`;
    b4.style.left = `${String(randomNumber(3, 80))}%`;
    b5.style.top = `${String(randomNumber(13, 70))}%`;
    b5.style.left = `${String(randomNumber(3, 80))}%`;
    b6.style.top = `${String(randomNumber(13, 70))}%`;
    b6.style.left = `${String(randomNumber(3, 80))}%`;
    b7.style.top = `${String(randomNumber(13, 70))}%`;
    b7.style.left = `${String(randomNumber(3, 80))}%`;
    // randomize word
    var random = randomNumber(0, sources.length);
    b1.setAttribute("src", sources[random]);
    var random = randomNumber(0, sources.length);
    b2.setAttribute("src", sources[random]);
    var random = randomNumber(0, sources.length);
    b3.setAttribute("src", sources[random]);
    var random = randomNumber(0, sources.length);
    b4.setAttribute("src", sources[random]);
    var random = randomNumber(0, sources.length);
    b5.setAttribute("src", sources[random]);
    var random = randomNumber(0, sources.length);
    b6.setAttribute("src", sources[random]);
    var random = randomNumber(0, sources.length);
    b7.setAttribute("src", sources[random]);
}

function randomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * max) + min;
}