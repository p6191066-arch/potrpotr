// ==========================
// SNEASEL-CHAN
// ==========================

const sneasel = document.getElementById("sneasel");
const sneaselImage = document.getElementById("sneasel-image");
const sneaselMessage = document.getElementById("sneasel-message");

let clicks = 0;
let resetTimer;

const sneaselStates = [
    {
        image: "sneasel-chanhappy.png",
        message: "Hey! Click on me! Only once!!"
    },
    {
        image: "sneasel-chanJoyous.png",
        message: "Hehe! Thank you!!"
    },
    {
        image: "sneasel-chanDetermined.png",
        message: "I said ONLY ONCE..."
    },
    {
        image: "sneasel-chanangry.png",
        message: "ARE YOU ANNOYING ME?!"
    },
    {
        image: "sneasel-chanShouting.png",
        message: "LEAVE ME ALONE!!"
    }
];

sneasel.addEventListener("click", () => {

    clicks++;

    const stateIndex = Math.min(clicks, 4);
    const state = sneaselStates[stateIndex];

    sneaselImage.src = state.image;
    sneaselMessage.textContent = state.message;

    clearTimeout(resetTimer);

    resetTimer = setTimeout(() => {

        clicks = 0;

        sneaselImage.src = sneaselStates[0].image;
        sneaselMessage.textContent = sneaselStates[0].message;

    }, 5000);

});

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("guestbook-form");
    const username = document.getElementById("username");
    const message = document.getElementById("message");
    const entries = document.getElementById("guestbook-entries");
    const counter = document.getElementById("entry-count");

    let guestbook = JSON.parse(
        localStorage.getItem("guestbook") || "[]"
    );

    function saveMessages() {
        localStorage.setItem(
            "guestbook",
            JSON.stringify(guestbook)
        );
    }

    function displayMessages() {

        entries.innerHTML = "";

        counter.textContent =
            guestbook.length + " messages found.";

        if (guestbook.length === 0) {
            entries.textContent =
                "No messages yet... Be the first visitor!";
            return;
        }

        guestbook.forEach((entry) => {

            const article = document.createElement("article");
            article.className = "guestbook-entry";

            const name = document.createElement("div");
            name.className = "entry-name";
            name.textContent = "★ " + entry.name;

            const date = document.createElement("div");
            date.className = "entry-date";
            date.textContent = entry.date;

            const text = document.createElement("p");
            text.className = "entry-message";
            text.textContent = entry.message;

            article.append(name, date, text);
            entries.appendChild(article);

        });
    }

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const newEntry = {
            name: username.value.trim(),
            message: message.value.trim(),
            date: new Date().toLocaleString()
        };

        if (!newEntry.name || !newEntry.message) {
            return;
        }

        guestbook.unshift(newEntry);

        saveMessages();
        displayMessages();

        form.reset();

    });

    displayMessages();

});