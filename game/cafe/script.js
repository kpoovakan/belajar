"use strict";

const orders = [
    "teh, bukan kopi",
    "kopi, bukan teh",
    "apel",
    "sup tomat",
    "tomat, tapi bukan sup",
    "tahu untuk sup",
    "sushi",
    "teh dan kopi",
    "sushi dan tahu",
    "tomat",
];

const answers = [
    "teh.png",
    "kopi.png",
    "apel.svg",
    "sup.png",
    "tomat.svg",
    "tahu.svg",
    "sushi.svg",
    ["teh.png", "kopi.png",],
    ["sushi.svg", "tahu.svg",],
    "tomat.svg",
];

globalThis.current = [];

function randomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * max) + min;
}

function newOrder() {
    const p = document.getElementById("order");
    var item = randomNumber(0, (Number(orders.length) - 1));
    if (p.innerText == orders[item]) {
        for (let i = 0; p.innerText == orders[item];) {
            var item = randomNumber(0, (Number(orders.length) - 1));
        }
    }
    p.innerText = orders[item];
}

function clicked(thisElement) {
    const text = document.getElementById("order").textContent;
    const index = orders.indexOf(text);
    const answer = answers[index];
    const name = thisElement.getAttribute("src");
    if (Array.isArray(answer)) {
        if (answer.includes(name)) {
            current.push(name);
            for (let i = 0; i < answer.length; i++) {
                if (!(current.includes(answer[i]))) {
                    audio(2);
                    return;
                }
            }
            audio(1);
            globalThis.current = [];
        } else {
            audio(0);
        }
    } else {
        if (name === answer) {
            audio(1);
        } else {
            audio(0);
        }
    }
    newOrder();
}

function audio(toPlay) { // in the parameter, 0 is for incorrect, 1 is for correct, and 2 is for ascending
    if (toPlay == true) toPlay = "correct.mp3";
    if (toPlay == false) toPlay = "incorrect.mp3";
    if (toPlay == 2) toPlay = "ascend.wav";
    const audio = new Audio(`../audio/${toPlay}`);
    audio.play();
}

window.addEventListener("load", newOrder());