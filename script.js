const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
    screens.forEach(screen => {
        screen.classList.toggle("active", screen.id === id);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function confetti(count = 100) {
    const layer = document.getElementById("confetti-layer");
    const colors = ["#FFD447", "#F28C28", "#718B45", "#FFE58A", "#E9A928", "#A7BD73"];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement("i");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = 2.5 + Math.random() * 3 + "s";
        piece.style.animationDelay = Math.random() * 0.8 + "s";
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        layer.appendChild(piece);
        window.setTimeout(() => piece.remove(), 6500);
    }
}

document.getElementById("open-surprise").addEventListener("click", () => {
    showScreen("birthday");
    confetti(90);
});

document.getElementById("show-message").addEventListener("click", () => {
    showScreen("message");
});

document.getElementById("message-to-gift").addEventListener("click", () => {
    showScreen("gift");
});

document.getElementById("to-final").addEventListener("click", () => {
    showScreen("final");
    confetti(140);
});

document.getElementById("replay").addEventListener("click", () => {
    showScreen("welcome");
    document.getElementById("flame").classList.remove("out");
    document.getElementById("gift-reveal").classList.remove("show");
    document.getElementById("unwrap").classList.remove("open");
    document.getElementById("gift-hint").textContent = "Tap to open your gift";
    document.querySelector(".cake-hint").textContent = "Tap the candle to make a wish!";
});

function makeWish() {
    document.getElementById("flame").classList.add("out");
    confetti(55);
    document.querySelector(".cake-hint").textContent = "Wish made! May it come true 💖";
}

document.getElementById("blow-candle").addEventListener("click", makeWish);
document.querySelector(".candle").addEventListener("click", makeWish);

document.getElementById("unwrap").addEventListener("click", () => {
    const gift = document.getElementById("unwrap");
    gift.classList.add("open");
    document.getElementById("gift-reveal").classList.add("show");
    document.getElementById("gift-hint").textContent = "Surprise! 💝";
    confetti(65);
});

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

music.loop = true;
music.volume = 0.8;

function updateMusicButton(isPlaying) {
    musicButton.innerHTML = isPlaying ? '♫ <span>Pause music</span>' : '♫ <span>Play music</span>';
    musicButton.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
    musicButton.setAttribute("aria-pressed", String(isPlaying));
}


musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            updateMusicButton(true);
        } catch (error) {
            updateMusicButton(false);
            console.error("The MP3 could not be played:", error);
            alert("Music could not be played. Make sure birthday.mp3 is in the same folder as index.html.");
        }
    } else {
        music.pause();
        updateMusicButton(false);
    }
});

music.addEventListener("play", () => updateMusicButton(true));
music.addEventListener("pause", () => updateMusicButton(false));
music.addEventListener("ended", () => updateMusicButton(false));
