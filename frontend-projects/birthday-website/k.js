
/* =========================================================
   KIRA'S CINEMATIC BIRTHDAY UNIVERSE
   Interactions, animations, music, and surprises
========================================================= */

"use strict";


/* =========================================================
   01. ELEMENT REFERENCES
========================================================= */

const starField = document.getElementById("starField");

const beginJourney = document.getElementById("beginJourney");
const soundToggle = document.getElementById("soundToggle");
const birthdayMusic = document.getElementById("birthdayMusic");

const revealLetter = document.getElementById("revealLetter");
const letterContent = document.getElementById("letterContent");
const typedLetter = document.getElementById("typedLetter");

const birthdayDisplay = document.querySelector(".birthday-display");
const wishButton = document.getElementById("wishButton");
const candleFlame = document.getElementById("candleFlame");
const cakeInstruction = document.getElementById("cakeInstruction");
const cakeStatus = document.getElementById("cakeStatus");

const openGiftButton = document.getElementById("openGift");
const giftReveal = document.getElementById("giftReveal");
const closeGiftButton = document.getElementById("closeGift");

const photoViewer = document.getElementById("photoViewer");
const expandedPhoto = document.getElementById("expandedPhoto");
const closePhotoViewer = document.getElementById("closePhotoViewer");

const replayExperience = document.getElementById("replayExperience");

const liveAnnouncement = document.getElementById("liveAnnouncement");


/* =========================================================
   02. EXPERIENCE SETTINGS
========================================================= */

const SETTINGS = {
    starCount: 150,
    musicVolume: 0.35,
    letterSpeed: 32
};

let musicPlaying = false;
let letterTimer = null;
let previousFocusElement = null;


/* =========================================================
   03. CREATE THE COSMIC STAR FIELD
========================================================= */

function createStars() {
    if (!starField) return;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < SETTINGS.starCount; i++) {
        const star = document.createElement("span");

        const isBright = Math.random() > 0.87;

        star.className = isBright
            ? "star star-bright"
            : "star";

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.setProperty(
            "--twinkle-duration",
            `${2.5 + Math.random() * 5}s`
        );

        star.style.setProperty(
            "--twinkle-delay",
            `${Math.random() * -8}s`
        );

        fragment.appendChild(star);
    }

    starField.appendChild(fragment);
}

createStars();


/* =========================================================
   04. ACCESSIBLE ANNOUNCEMENTS
========================================================= */

function announce(message) {
    if (!liveAnnouncement) return;

    liveAnnouncement.textContent = message;
}


/* =========================================================
   05. CINEMATIC ENTRANCE
========================================================= */

if (beginJourney) {
    beginJourney.addEventListener("click", () => {
        const journeySection = document.getElementById("journey");

        if (journeySection) {
            journeySection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            announce("Welcome to your birthday universe, Kira.");
        }

        // Begin music only after the visitor interacts.
        // This works around many browsers' autoplay restrictions.
        startMusic();
    });
}


/* =========================================================
   06. BACKGROUND MUSIC
========================================================= */

if (birthdayMusic) {
    birthdayMusic.volume = SETTINGS.musicVolume;

    birthdayMusic.addEventListener("play", () => {
        musicPlaying = true;
        updateMusicButton();
    });

    birthdayMusic.addEventListener("pause", () => {
        musicPlaying = false;
        updateMusicButton();
    });

    birthdayMusic.addEventListener("error", () => {
        musicPlaying = false;
        updateMusicButton();
        console.warn(
            "Birthday music could not be loaded. Check music/birthday-song.mp3."
        );
    });
}

function updateMusicButton() {
    if (!soundToggle) return;

    const icon = soundToggle.querySelector("i");

    if (icon) {
        icon.className = musicPlaying
            ? "fa-solid fa-volume-high"
            : "fa-solid fa-volume-xmark";
    }

    soundToggle.setAttribute(
        "aria-pressed",
        String(musicPlaying)
    );

    soundToggle.setAttribute(
        "aria-label",
        musicPlaying ? "Mute background music" : "Play background music"
    );
}

async function startMusic() {
    if (!birthdayMusic || musicPlaying) return;

    try {
        await birthdayMusic.play();
    } catch (error) {
        console.info(
            "Music playback was unavailable. The visitor can try the sound button."
        );

        updateMusicButton();
    }
}

function stopMusic() {
    if (!birthdayMusic) return;

    birthdayMusic.pause();
}

if (soundToggle) {
    soundToggle.addEventListener("click", async () => {
        if (!birthdayMusic) return;

        if (musicPlaying) {
            stopMusic();
            return;
        }

        await startMusic();
    });
}


/* =========================================================
   07. SECRET BIRTHDAY LETTER
========================================================= */

const birthdayLetter = [
    "Hey Kira, my Birthday Beb. 💜",
    "",
    "First of all, congratulations on surviving another year of life. 😂",
    "",
    "I hope this new chapter brings you genuine happiness, beautiful opportunities, unforgettable memories, and countless reasons to smile.",
    "",
    "May you keep growing, discovering new things, chasing your dreams, and becoming an even better version of yourself.",
    "",
    "And please, no matter how old you get, do not become too serious. The world already has enough serious people. We need your Beb energy. 😭😂",
    "",
    "Today is your day. Enjoy it, celebrate yourself, eat something delicious, and remember that you deserve good things.",
    "",
    "Happy Birthday, Kira. May your next trip around the sun be extraordinary. 🌌💜"
].join("\n");

function revealBirthdayLetter() {
    if (!letterContent || !typedLetter || !revealLetter) return;

    // Prevent repeated clicks from creating multiple timers.
    if (letterTimer !== null) return;

    revealLetter.disabled = true;

    letterContent.hidden = false;
    typedLetter.textContent = "";

    revealLetter.innerHTML = `
        <i class="fa-solid fa-sparkles"></i>
        <span>REVEALING YOUR MESSAGE...</span>
    `;

    let index = 0;

    function typeNextCharacter() {
        if (index >= birthdayLetter.length) {
            finishLetter();
            return;
        }

        typedLetter.textContent += birthdayLetter.charAt(index);
        index++;

        letterTimer = window.setTimeout(
            typeNextCharacter,
            SETTINGS.letterSpeed
        );
    }

    typeNextCharacter();
}

function finishLetter() {
    if (letterTimer !== null) {
        window.clearTimeout(letterTimer);
        letterTimer = null;
    }

    if (typedLetter) {
        typedLetter.textContent = birthdayLetter;
    }

    if (revealLetter) {
        revealLetter.disabled = false;

        revealLetter.innerHTML = `
            <i class="fa-solid fa-heart"></i>
            <span>MESSAGE UNLOCKED</span>
        `;

        revealLetter.setAttribute("aria-expanded", "true");
    }

    announce("Your birthday message has been revealed.");
}

if (revealLetter) {
    revealLetter.setAttribute("aria-expanded", "false");

    revealLetter.addEventListener("click", revealBirthdayLetter);
}


/* =========================================================
   08. MAKE A BIRTHDAY WISH
========================================================= */

let wishMade = false;

function celebrateWish() {
    if (wishMade || !birthdayDisplay) return;

    wishMade = true;

    birthdayDisplay.classList.add("wish-made");

    if (wishButton) {
        wishButton.disabled = true;

        wishButton.innerHTML = `
            <i class="fa-solid fa-check"></i>
            <span>WISH SENT TO THE UNIVERSE</span>
        `;
    }

    if (cakeInstruction) {
        cakeInstruction.textContent = "The universe is listening. ✨";
    }

    if (cakeStatus) {
        cakeStatus.textContent =
            "Your wish is on its way, Beb. Make this year count. 💜";
    }

    announce("Your birthday wish has been sent to the universe.");

    launchConfetti();
}

if (wishButton) {
    wishButton.addEventListener("click", celebrateWish);
}


/* =========================================================
   09. MYSTERY GIFT
========================================================= */

let giftOpened = false;

function openMysteryGift() {
    if (giftOpened || !giftReveal || !openGiftButton) return;

    giftOpened = true;

    openGiftButton.classList.add("gift-opened");

    const lid = openGiftButton.querySelector(".gift-lid");

    if (lid) {
        lid.style.transform = "translate(-7px, -24px) rotate(-22deg)";
    }

    giftReveal.hidden = false;

    giftReveal.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    openGiftButton.setAttribute("aria-expanded", "true");

    announce("Your mystery birthday gift is open.");
}

function closeMysteryGift() {
    if (!giftReveal || !openGiftButton) return;

    giftReveal.hidden = true;

    openGiftButton.classList.remove("gift-opened");
    openGiftButton.setAttribute("aria-expanded", "false");

    const lid = openGiftButton.querySelector(".gift-lid");

    if (lid) {
        lid.style.transform = "";
    }

    openGiftButton.focus();
}

if (openGiftButton) {
    openGiftButton.setAttribute("aria-expanded", "false");

    openGiftButton.addEventListener("click", openMysteryGift);
}

if (closeGiftButton) {
    closeGiftButton.addEventListener("click", closeMysteryGift);
}


/* =========================================================
   10. PHOTO GALLERY AND FULL-SCREEN VIEWER
========================================================= */

const memoryItems = document.querySelectorAll(".memory-item");

function openPhotoViewer(button) {
    if (!photoViewer || !expandedPhoto) return;

    const imagePath = button.dataset.image;

    if (!imagePath) return;

    const galleryImage = button.querySelector("img");

    previousFocusElement = button;

    expandedPhoto.src = imagePath;
    expandedPhoto.alt = galleryImage
        ? galleryImage.alt
        : "Expanded birthday memory";

    photoViewer.hidden = false;

    document.body.style.overflow = "hidden";

    if (closePhotoViewer) {
        closePhotoViewer.focus();
    }
}

function closePhoto() {
    if (!photoViewer || photoViewer.hidden) return;

    photoViewer.hidden = true;

    expandedPhoto.src = "";

    document.body.style.overflow = "";

    if (
        previousFocusElement &&
        document.contains(previousFocusElement)
    ) {
        previousFocusElement.focus();
    }
}

memoryItems.forEach((button) => {
    button.addEventListener("click", () => {
        openPhotoViewer(button);
    });
});

if (closePhotoViewer) {
    closePhotoViewer.addEventListener("click", closePhoto);
}

if (photoViewer) {
    photoViewer.addEventListener("click", (event) => {
        if (event.target === photoViewer) {
            closePhoto();
        }
    });
}

// Escape closes the image viewer.
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        photoViewer &&
        !photoViewer.hidden
    ) {
        closePhoto();
    }
});


/* =========================================================
   11. CONFETTI CELEBRATION
========================================================= */

function launchConfetti() {
    const colors = [
        "#b69aff",
        "#8f5cff",
        "#efb9ff",
        "#f8f4ff",
        "#d6a5ff"
    ];

    const fragment = document.createDocumentFragment();

    const confettiContainer = document.createElement("div");

    confettiContainer.setAttribute("aria-hidden", "true");

    Object.assign(confettiContainer.style, {
        position: "fixed",
        inset: "0",
        zIndex: "90",
        overflow: "hidden",
        pointerEvents: "none"
    });

    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");

        const size = 4 + Math.random() * 7;
        const duration = 2.2 + Math.random() * 2.8;
        const horizontalPosition = Math.random() * 100;

        Object.assign(particle.style, {
            position: "absolute",
            top: "-20px",
            left: `${horizontalPosition}%`,
            width: `${size}px`,
            height: `${size * 1.5}px`,
            backgroundColor: colors[
                Math.floor(Math.random() * colors.length)
            ],
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            opacity: "0.95",
            transform: `rotate(${Math.random() * 360}deg)`
        });

        particle.animate(
            [
                {
                    transform: `translate3d(0, 0, 0) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform:
                        `translate3d(${Math.random() * 180 - 90}px, ` +
                        `${window.innerHeight + 80}px, 0) ` +
                        `rotate(${Math.random() * 900 - 450}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration * 1000,
                delay: Math.random() * 800,
                easing: "cubic-bezier(.25,.46,.45,.94)",
                fill: "forwards"
            }
        );

        fragment.appendChild(particle);
    }

    confettiContainer.appendChild(fragment);
    document.body.appendChild(confettiContainer);

    window.setTimeout(() => {
        confettiContainer.remove();
    }, 6500);
}


/* =========================================================
   12. REPLAY THE EXPERIENCE
========================================================= */

if (replayExperience) {
    replayExperience.addEventListener("click", () => {
        // Stop any unfinished letter animation.
        if (letterTimer !== null) {
            window.clearTimeout(letterTimer);
            letterTimer = null;
        }

        // Restore the birthday message.
        if (letterContent) {
            letterContent.hidden = true;
        }

        if (typedLetter) {
            typedLetter.textContent = "";
        }

        if (revealLetter) {
            revealLetter.disabled = false;

            revealLetter.innerHTML = `
                <i class="fa-regular fa-envelope"></i>
                <span>OPEN YOUR MESSAGE</span>
            `;

            revealLetter.setAttribute("aria-expanded", "false");
        }

        // Restore the birthday cake.
        wishMade = false;

        if (birthdayDisplay) {
            birthdayDisplay.classList.remove("wish-made");
        }

        if (wishButton) {
            wishButton.disabled = false;

            wishButton.innerHTML = `
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span>MAKE A WISH</span>
            `;
        }

        if (cakeInstruction) {
            cakeInstruction.textContent = "Make a wish, Beb. ✨";
        }

        if (cakeStatus) {
            cakeStatus.textContent = "";
        }

        // Restore the gift.
        giftOpened = false;

        if (giftReveal) {
            giftReveal.hidden = true;
        }

        if (openGiftButton) {
            openGiftButton.classList.remove("gift-opened");
            openGiftButton.setAttribute("aria-expanded", "false");

            const lid = openGiftButton.querySelector(".gift-lid");

            if (lid) {
                lid.style.transform = "";
            }
        }

        // Return to the opening scene.
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        announce("The birthday universe is ready to explore again.");
    });
}


/* =========================================================
   13. INITIALIZE THE EXPERIENCE
========================================================= */

function initializeExperience() {
    updateMusicButton();

    console.info(
        "%cKIRA'S BIRTHDAY UNIVERSE",
        "color: #b69aff; font-size: 18px; font-weight: bold;"
    );

    console.info(
        "Cosmic systems initialized. Ready for a birthday adventure."
    );
}

initializeExperience();


