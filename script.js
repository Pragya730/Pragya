function birthdaySurprise() {

    // Surprise section show karo
    const surprise = document.getElementById("surprise");

    surprise.classList.add("show");


    // Button hide karo
    const button = document.getElementById("surpriseBtn");

    button.style.display = "none";


    // Surprise section tak smoothly scroll
    setTimeout(function() {

        surprise.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);


    // Hearts animation
    createHearts();


    // Confetti animation
    createConfetti();
}


/* ❤️ Hearts Create */

function createHearts() {

    const hearts = [
        "❤️",
        "💖",
        "💕",
        "💗",
        "💓",
        "💞",
        "💝"
    ];

    for (let i = 0; i < 40; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.setProperty(
            "--moveX",
            (Math.random() * 300 - 150) + "px"
        );

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        heart.style.fontSize =
            (18 + Math.random() * 25) + "px";

        document.body.appendChild(heart);


        // Remove after animation

        setTimeout(function() {
            heart.remove();
        }, 6000);
    }
}


/* 🎉 Confetti Create */

function createConfetti() {

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.width =
            (5 + Math.random() * 8) + "px";

        confetti.style.height =
            (10 + Math.random() * 15) + "px";

        confetti.style.background =
            getRandomColor();

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        confetti.style.animationDuration =
            (3 + Math.random() * 2) + "s";

        document.body.appendChild(confetti);


        // Remove after animation

        setTimeout(function() {
            confetti.remove();
        }, 6000);
    }
}


/* 🌈 Random Confetti Colors */

function getRandomColor() {

    const colors = [
        "#ff4081",
        "#e91e63",
        "#ff9800",
        "#9c27b0",
        "#2196f3",
        "#4caf50",
        "#ffd600"
    ];

    return colors[
        Math.floor(Math.random() * colors.length)
    ];
}