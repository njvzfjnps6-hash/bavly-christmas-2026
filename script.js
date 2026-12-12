// ==========================================
// BAVLY CHRISTMAS 2026
// ==========================================

console.log("BAVLY SCRIPT LOADED");

// CHRISTMAS COUNTDOWN

function updateCountdown() {

    const countdown = document.getElementById("countdown");

    if (!countdown) {
        console.error("Countdown element not found!");
        return;
    }

    const christmas = new Date(2026, 11, 25, 0, 0, 0);
    const now = new Date();

    const difference = christmas.getTime() - now.getTime();

    if (difference <= 0) {
        countdown.innerHTML = "MERRY CHRISTMAS! 🎄";
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    countdown.innerHTML = `
        <div class="countdown-container">

            <div class="time-box">
                <span>${days}</span>
                <small>DAYS</small>
            </div>

            <div class="time-box">
                <span>${String(hours).padStart(2, "0")}</span>
                <small>HOURS</small>
            </div>

            <div class="time-box">
                <span>${String(minutes).padStart(2, "0")}</span>
                <small>MINUTES</small>
            </div>

            <div class="time-box">
                <span>${String(seconds).padStart(2, "0")}</span>
                <small>SECONDS</small>
            </div>

        </div>
    `;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// CHRISTMAS GIFT

const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");

if (giftBtn && giftMessage) {
    giftBtn.addEventListener("click", function() {
        giftMessage.style.display = "block";
        giftMessage.style.visibility = "visible";
        giftMessage.style.opacity = "1";

        giftBtn.innerHTML = "GIFT OPENED ❤️";
        giftBtn.disabled = true;

        giftMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}


// SNOW ANIMATION

function createSnowflake() {

    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 12 + 8) + "px";

    snowflake.style.opacity =
        Math.random() * 0.7 + 0.3;

    const duration = Math.random() * 5 + 5;

    snowflake.style.animationDuration = duration + "s";

    document.body.appendChild(snowflake);

    setTimeout(function() {
        snowflake.remove();
    }, duration * 1000);

}

setInterval(createSnowflake, 180);

