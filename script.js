"use strict";

/* =========================================================
   SCREEN REFERENCES
   ========================================================= */

const loadingScreen =
    document.getElementById("loading-screen");

const loadingFill =
    document.getElementById("loading-fill");

const loadingPercentage =
    document.getElementById("loading-percentage");

const startScreen =
    document.getElementById("start-screen");

const missionScreen =
    document.getElementById("mission-screen");

const challengeOneScreen =
    document.getElementById("challenge-one-screen");

const challengeTwoScreen =
    document.getElementById("challenge-two-screen");

const challengeThreeScreen =
    document.getElementById("challenge-three-screen");

const badgeScreen =
    document.getElementById("badge-screen");

const reflectionScreen =
    document.getElementById("reflection-screen");

const completionScreen =
    document.getElementById("completion-screen");

/* =========================================================
   HUD REFERENCES
   ========================================================= */

const gameHud =
    document.getElementById("game-hud");

const xpDisplay =
    document.getElementById("xp-display");

const finalXpDisplay =
    document.getElementById("final-xp-display");

const challengeProgress =
    document.getElementById("challenge-progress");

const progressPercentage =
    document.getElementById("progress-percentage");

const progressFill =
    document.getElementById("progress-fill");

/* =========================================================
   SOUND REFERENCES
   ========================================================= */

const soundToggle =
    document.getElementById("sound-toggle");

const soundIcon =
    document.getElementById("sound-icon");

const soundLabel =
    document.getElementById("sound-label");

/* =========================================================
   BUTTON REFERENCES
   ========================================================= */

const startButton =
    document.getElementById("start-button");

const continueButton =
    document.getElementById("continue-button");

const nextChallengeButton =
    document.getElementById(
        "next-challenge-button"
    );

const thirdChallengeButton =
    document.getElementById(
        "third-challenge-button"
    );

const completeMissionButton =
    document.getElementById(
        "complete-mission-button"
    );

const continueReflectionButton =
    document.getElementById(
        "continue-reflection-button"
    );

const submitReflectionButton =
    document.getElementById(
        "submit-reflection-button"
    );

const playAgainButton =
    document.getElementById(
        "play-again-button"
    );

/* =========================================================
   CHALLENGE 1 REFERENCES
   ========================================================= */

const challengeOnePlaceholder =
    document.getElementById(
        "challenge-one-placeholder"
    );

const challengeOneImage =
    document.getElementById(
        "challenge-one-image"
    );

const challengeOneFeedback =
    document.getElementById(
        "challenge-one-feedback"
    );

const challengeOneAnswers =
    document.querySelectorAll(
        ".challenge-one-answer"
    );

/* =========================================================
   CHALLENGE 2 REFERENCES
   ========================================================= */

const challengeTwoPlaceholder =
    document.getElementById(
        "challenge-two-placeholder"
    );

const challengeTwoImage =
    document.getElementById(
        "challenge-two-image"
    );

const challengeTwoFeedback =
    document.getElementById(
        "challenge-two-feedback"
    );

const challengeTwoAnswers =
    document.querySelectorAll(
        ".challenge-two-answer"
    );

/* =========================================================
   CHALLENGE 3 REFERENCES
   ========================================================= */

const challengeThreePlaceholder =
    document.getElementById(
        "challenge-three-placeholder"
    );

const challengeThreeImage =
    document.getElementById(
        "challenge-three-image"
    );

const challengeThreeFeedback =
    document.getElementById(
        "challenge-three-feedback"
    );

const challengeThreeAnswers =
    document.querySelectorAll(
        ".challenge-three-answer"
    );

/* =========================================================
   REFLECTION REFERENCES
   ========================================================= */

const reflectionText =
    document.getElementById(
        "reflection-text"
    );

const characterCount =
    document.getElementById(
        "character-count"
    );

const reflectionFeedback =
    document.getElementById(
        "reflection-feedback"
    );

/* =========================================================
   CONFETTI
   ========================================================= */

const confettiContainer =
    document.getElementById(
        "confetti-container"
    );

/* =========================================================
   GAME STATE
   ========================================================= */

let xp = 0;

let challengeOneCompleted = false;
let challengeTwoCompleted = false;
let challengeThreeCompleted = false;

let soundEnabled = false;

let audioContext = null;
let ambientOscillator = null;
let ambientGain = null;

/* =========================================================
   LOADING EXPERIENCE
   ========================================================= */

function runLoadingSequence() {
    let progress = 0;

    const loadingTimer =
        window.setInterval(function () {
            const increase =
                Math.floor(
                    Math.random() * 13
                ) + 5;

            progress = Math.min(
                progress + increase,
                100
            );

            loadingFill.style.width =
                progress + "%";

            loadingPercentage.textContent =
                progress + "%";

            if (progress >= 100) {
                window.clearInterval(
                    loadingTimer
                );

                window.setTimeout(
                    function () {
                        loadingScreen.classList.add(
                            "loading-complete"
                        );
                    },
                    350
                );
            }
        }, 115);
}

/* =========================================================
   SCREEN MANAGEMENT
   ========================================================= */

function showScreen(screenToShow) {
    const screens =
        document.querySelectorAll(
            ".screen"
        );

    screens.forEach(
        function (screen) {
            screen.classList.add(
                "hidden"
            );
        }
    );

    screenToShow.classList.remove(
        "hidden"
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =========================================================
   HUD AND XP
   ========================================================= */

function updateChallengeProgress(
    challengeNumber
) {
    const percentage =
        Math.round(
            challengeNumber / 3 * 100
        );

    challengeProgress.textContent =
        "CHALLENGE "
        + challengeNumber
        + " OF 3";

    progressPercentage.textContent =
        percentage + "%";

    progressFill.style.width =
        percentage + "%";
}

function animateNumber(
    element,
    from,
    to,
    duration
) {
    const startTime =
        performance.now();

    function updateNumber(
        currentTime
    ) {
        const elapsed =
            currentTime - startTime;

        const progress =
            Math.min(
                elapsed / duration,
                1
            );

        const easedProgress =
            1 -
            Math.pow(
                1 - progress,
                3
            );

        const currentValue =
            Math.round(
                from
                + (
                    to - from
                )
                * easedProgress
            );

        element.textContent =
            currentValue;

        if (progress < 1) {
            requestAnimationFrame(
                updateNumber
            );
        }
    }

    requestAnimationFrame(
        updateNumber
    );
}

function updateXp(amount) {
    const oldXp = xp;

    xp += amount;

    animateNumber(
        xpDisplay,
        oldXp,
        xp,
        650
    );
}

/* =========================================================
   ANSWER HELPERS
   ========================================================= */

function resetFeedbackStyle(
    feedbackElement
) {
    feedbackElement.classList.remove(
        "correct-feedback",
        "incorrect-feedback"
    );
}

function clearAnswerSelection(
    answerButtons
) {
    answerButtons.forEach(
        function (button) {
            button.classList.remove(
                "correct-answer",
                "selected-wrong-answer"
            );
        }
    );
}

function lockAnswers(
    answerButtons,
    correctButton
) {
    answerButtons.forEach(
        function (button) {
            button.disabled = true;
        }
    );

    clearAnswerSelection(
        answerButtons
    );

    correctButton.classList.add(
        "correct-answer"
    );
}

function resetAnswerButtons(
    answerButtons
) {
    answerButtons.forEach(
        function (button) {
            button.disabled = false;

            button.classList.remove(
                "correct-answer",
                "selected-wrong-answer"
            );
        }
    );
}

function showChallengeImage(
    imageElement,
    placeholderElement,
    imagePath,
    description
) {
    imageElement.src =
        imagePath;

    imageElement.alt =
        description;

    placeholderElement.classList.add(
        "hidden"
    );

    imageElement.classList.remove(
        "hidden"
    );
}

/* =========================================================
   AUDIO ENGINE
   ========================================================= */

function createAudioContext() {
    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext
            || window.webkitAudioContext;

        if (!AudioContextClass) {
            return false;
        }

        audioContext =
            new AudioContextClass();
    }

    if (
        audioContext.state
        === "suspended"
    ) {
        audioContext.resume();
    }

    return true;
}

function playTone(
    frequency,
    duration,
    type = "sine",
    volume = 0.035,
    delay = 0
) {
    if (!soundEnabled) {
        return;
    }

    if (!createAudioContext()) {
        return;
    }

    const startTime =
        audioContext.currentTime
        + delay;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.type = type;

    oscillator.frequency
        .setValueAtTime(
            frequency,
            startTime
        );

    gain.gain
        .setValueAtTime(
            volume,
            startTime
        );

    gain.gain
        .exponentialRampToValueAtTime(
            0.0001,
            startTime + duration
        );

    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );

    oscillator.start(startTime);

    oscillator.stop(
        startTime + duration
    );
}

function playClickSound() {
    playTone(
        380,
        0.075,
        "sine",
        0.018
    );
}

function playIncorrectSound() {
    playTone(
        175,
        0.17,
        "triangle",
        0.035
    );

    playTone(
        125,
        0.22,
        "triangle",
        0.03,
        0.09
    );
}

function playCorrectSound() {
    playTone(
        440,
        0.14,
        "sine",
        0.03
    );

    playTone(
        660,
        0.22,
        "sine",
        0.038,
        0.1
    );
}

function playBadgeSound() {
    const notes =
        [
            392,
            523,
            659,
            784
        ];

    notes.forEach(
        function (note, index) {
            playTone(
                note,
                0.34,
                "sine",
                0.032,
                index * 0.12
            );
        }
    );
}

function playCompletionSound() {
    const notes =
        [
            523,
            659,
            784,
            1046
        ];

    notes.forEach(
        function (note, index) {
            playTone(
                note,
                0.42,
                "sine",
                0.034,
                index * 0.13
            );
        }
    );
}

function startAmbientSound() {
    if (
        !soundEnabled
        || ambientOscillator
        || !createAudioContext()
    ) {
        return;
    }

    ambientOscillator =
        audioContext.createOscillator();

    ambientGain =
        audioContext.createGain();

    ambientOscillator.type =
        "sine";

    ambientOscillator.frequency
        .setValueAtTime(
            54,
            audioContext.currentTime
        );

    ambientGain.gain
        .setValueAtTime(
            0.004,
            audioContext.currentTime
        );

    ambientOscillator.connect(
        ambientGain
    );

    ambientGain.connect(
        audioContext.destination
    );

    ambientOscillator.start();
}

function stopAmbientSound() {
    if (!ambientOscillator) {
        return;
    }

    try {
        ambientOscillator.stop();
        ambientOscillator.disconnect();
    } catch (error) {
        console.warn(
            "Ambient audio could not stop cleanly.",
            error
        );
    }

    ambientOscillator = null;
    ambientGain = null;
}

function updateSoundControl() {
    if (soundEnabled) {
        soundToggle.classList.add(
            "sound-enabled"
        );

        soundLabel.textContent =
            "SOUND ON";

        soundIcon.textContent =
            "◕";
    } else {
        soundToggle.classList.remove(
            "sound-enabled"
        );

        soundLabel.textContent =
            "SOUND OFF";

        soundIcon.textContent =
            "◖";
    }
}

/* =========================================================
   CONFETTI
   ========================================================= */

function launchConfetti(
    amount = 90
) {
    const colors =
        [
            "#6558f5",
            "#988fff",
            "#4d8cff",
            "#4dd9e8",
            "#53e493",
            "#ffd36a",
            "#ffffff"
        ];

    confettiContainer.innerHTML = "";

    for (
        let index = 0;
        index < amount;
        index += 1
    ) {
        const piece =
            document.createElement(
                "span"
            );

        piece.className =
            "confetti-piece";

        piece.style.left =
            Math.random() * 100
            + "vw";

        piece.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random()
                    * colors.length
                )
            ];

        piece.style.setProperty(
            "--duration",
            2.8
            + Math.random() * 2.2
            + "s"
        );

        piece.style.setProperty(
            "--drift",
            (
                Math.random() * 260
                - 130
            ) + "px"
        );

        piece.style.setProperty(
            "--rotation",
            (
                Math.random() * 900
                - 450
            ) + "deg"
        );

        piece.style.animationDelay =
            Math.random() * 0.8
            + "s";

        piece.style.width =
            6 + Math.random() * 7
            + "px";

        piece.style.height =
            9 + Math.random() * 12
            + "px";

        piece.style.borderRadius =
            Math.random() > 0.55
            ? "50%"
            : "2px";

        confettiContainer.appendChild(
            piece
        );
    }

    window.setTimeout(
        function () {
            confettiContainer.innerHTML =
                "";
        },
        6000
    );
}

/* =========================================================
   REFLECTION RESET
   ========================================================= */

function resetReflection() {
    const reflectionAnswers =
        document.querySelectorAll(
            'input[name="reflection-answer"]'
        );

    reflectionAnswers.forEach(
        function (answer) {
            answer.checked = false;
        }
    );

    reflectionText.value = "";

    characterCount.textContent =
        "0";

    reflectionFeedback.textContent =
        "";
}

/* =========================================================
   FULL GAME RESET
   ========================================================= */

function resetGame() {
    xp = 0;

    challengeOneCompleted = false;
    challengeTwoCompleted = false;
    challengeThreeCompleted = false;

    xpDisplay.textContent =
        "0";

    finalXpDisplay.textContent =
        "0";

    updateChallengeProgress(1);

    challengeOneFeedback.textContent =
        "";

    challengeTwoFeedback.textContent =
        "";

    challengeThreeFeedback.textContent =
        "";

    resetFeedbackStyle(
        challengeOneFeedback
    );

    resetFeedbackStyle(
        challengeTwoFeedback
    );

    resetFeedbackStyle(
        challengeThreeFeedback
    );

    resetAnswerButtons(
        challengeOneAnswers
    );

    resetAnswerButtons(
        challengeTwoAnswers
    );

    resetAnswerButtons(
        challengeThreeAnswers
    );

    challengeOneImage.src = "";

    challengeOneImage.classList.add(
        "hidden"
    );

    challengeOnePlaceholder.classList.remove(
        "hidden"
    );

    challengeTwoImage.src = "";

    challengeTwoImage.classList.add(
        "hidden"
    );

    challengeTwoPlaceholder.classList.remove(
        "hidden"
    );

    challengeThreeImage.src = "";

    challengeThreeImage.classList.add(
        "hidden"
    );

    challengeThreePlaceholder.classList.remove(
        "hidden"
    );

    nextChallengeButton.classList.add(
        "hidden"
    );

    thirdChallengeButton.classList.add(
        "hidden"
    );

    completeMissionButton.classList.add(
        "hidden"
    );

    resetReflection();

    gameHud.classList.add(
        "hidden"
    );

    confettiContainer.innerHTML = "";

    showScreen(
        startScreen
    );
}

/* =========================================================
   SOUND TOGGLE
   ========================================================= */

soundToggle.addEventListener(
    "click",
    function () {
        soundEnabled =
            !soundEnabled;

        updateSoundControl();

        if (soundEnabled) {
            createAudioContext();

            startAmbientSound();

            playTone(
                520,
                0.16,
                "sine",
                0.03
            );
        } else {
            stopAmbientSound();
        }
    }
);

/* =========================================================
   GENERAL BUTTON SOUND
   ========================================================= */

document
    .querySelectorAll("button")
    .forEach(
        function (button) {
            button.addEventListener(
                "click",
                function () {
                    if (
                        button !==
                        soundToggle
                    ) {
                        playClickSound();
                    }
                }
            );
        }
    );

/* =========================================================
   START AND BRIEFING
   ========================================================= */

startButton.addEventListener(
    "click",
    function () {
        showScreen(
            missionScreen
        );
    }
);

continueButton.addEventListener(
    "click",
    function () {
        updateChallengeProgress(1);

        gameHud.classList.remove(
            "hidden"
        );

        showScreen(
            challengeOneScreen
        );
    }
);

/* =========================================================
   CHALLENGE 1
   ========================================================= */

challengeOneAnswers.forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                if (
                    challengeOneCompleted
                ) {
                    return;
                }

                const selectedAnswer =
                    button.dataset.answer;

                resetFeedbackStyle(
                    challengeOneFeedback
                );

                clearAnswerSelection(
                    challengeOneAnswers
                );

                if (
                    selectedAnswer
                    === "wide"
                ) {
                    showChallengeImage(
                        challengeOneImage,
                        challengeOnePlaceholder,
                        "images/challenge-1-wide.jpg",
                        "A wide shot of a distressed character sitting in a room"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeOneFeedback.textContent =
                        "Not quite. The wide shot reveals more of the room, but the environment reduces access to the character’s emotional reaction.";

                    challengeOneFeedback.classList.add(
                        "incorrect-feedback"
                    );

                    playIncorrectSound();
                }

                if (
                    selectedAnswer
                    === "medium"
                ) {
                    showChallengeImage(
                        challengeOneImage,
                        challengeOnePlaceholder,
                        "images/challenge-1-medium.jpg",
                        "A medium shot of a distressed character"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeOneFeedback.textContent =
                        "Closer, but the medium shot still provides less facial detail than needed to maximise the emotional impact.";

                    challengeOneFeedback.classList.add(
                        "incorrect-feedback"
                    );

                    playIncorrectSound();
                }

                if (
                    selectedAnswer
                    === "close"
                ) {
                    showChallengeImage(
                        challengeOneImage,
                        challengeOnePlaceholder,
                        "images/challenge-1-closeup.jpg",
                        "A close-up revealing the distressed character’s emotional reaction"
                    );

                    challengeOneFeedback.textContent =
                        "Correct. A close-up reveals subtle facial emotion, concentrates audience attention and creates intimacy. +100 XP";

                    challengeOneFeedback.classList.add(
                        "correct-feedback"
                    );

                    updateXp(100);

                    challengeOneCompleted =
                        true;

                    lockAnswers(
                        challengeOneAnswers,
                        button
                    );

                    nextChallengeButton.classList.remove(
                        "hidden"
                    );

                    playCorrectSound();
                }
            }
        );
    }
);

nextChallengeButton.addEventListener(
    "click",
    function () {
        updateChallengeProgress(2);

        showScreen(
            challengeTwoScreen
        );
    }
);

/* =========================================================
   CHALLENGE 2
   ========================================================= */

challengeTwoAnswers.forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                if (
                    challengeTwoCompleted
                ) {
                    return;
                }

                const selectedAnswer =
                    button.dataset.answer;

                resetFeedbackStyle(
                    challengeTwoFeedback
                );

                clearAnswerSelection(
                    challengeTwoAnswers
                );

                if (
                    selectedAnswer
                    === "close"
                ) {
                    showChallengeImage(
                        challengeTwoImage,
                        challengeTwoPlaceholder,
                        "images/challenge-2-closeup.jpg",
                        "A close-up of an isolated character"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeTwoFeedback.textContent =
                        "Not quite. The close-up reveals emotion, but it removes most of the environment and weakens the visual sense of isolation.";

                    challengeTwoFeedback.classList.add(
                        "incorrect-feedback"
                    );

                    playIncorrectSound();
                }

                if (
                    selectedAnswer
                    === "medium"
                ) {
                    showChallengeImage(
                        challengeTwoImage,
                        challengeTwoPlaceholder,
                        "images/challenge-2-medium.jpg",
                        "A medium shot of a character standing inside a large location"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeTwoFeedback.textContent =
                        "Closer, but the medium shot still gives the character too much visual importance compared with the surrounding space.";

                    challengeTwoFeedback.classList.add(
                        "incorrect-feedback"
                    );

                    playIncorrectSound();
                }

                if (
                    selectedAnswer
                    === "wide"
                ) {
                    showChallengeImage(
                        challengeTwoImage,
                        challengeTwoPlaceholder,
                        "images/challenge-2-wide.jpg",
                        "A wide shot of a character standing alone in a large empty location"
                    );

                    challengeTwoFeedback.textContent =
                        "Correct. The wide shot makes the character appear small within the environment, strongly emphasising distance and isolation. +100 XP";

                    challengeTwoFeedback.classList.add(
                        "correct-feedback"
                    );

                    updateXp(100);

                    challengeTwoCompleted =
                        true;

                    lockAnswers(
                        challengeTwoAnswers,
                        button
                    );

                    thirdChallengeButton.classList.remove(
                        "hidden"
                    );

                    playCorrectSound();
                }
            }
        );
    }
);

thirdChallengeButton.addEventListener(
    "click",
    function () {
        updateChallengeProgress(3);

        showScreen(
            challengeThreeScreen
        );
    }
);

/* =========================================================
   CHALLENGE 3
   ========================================================= */

challengeThreeAnswers.forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                if (
                    challengeThreeCompleted
                ) {
                    return;
                }

                const selectedAnswer =
                    button.dataset.answer;

                resetFeedbackStyle(
                    challengeThreeFeedback
                );

                clearAnswerSelection(
                    challengeThreeAnswers
                );

                if (
                    selectedAnswer
                    === "wide"
                ) {
                    showChallengeImage(
                        challengeThreeImage,
                        challengeThreePlaceholder,
                        "images/challenge-3-wide.jpg",
                        "A wide shot showing a character entering a room and discovering a visitor"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeThreeFeedback.textContent =
                        "Not quite. The wide shot clearly presents the location and both characters, but the emotional reaction becomes too distant.";

                    challengeThreeFeedback.classList.add(
                        "incorrect-feedback"
                    );

                    playIncorrectSound();
                }

                if (
                    selectedAnswer
                    === "close"
                ) {
                    showChallengeImage(
                        challengeThreeImage,
                        challengeThreePlaceholder,
                        "images/challenge-3-closeup.jpg",
                        "A close-up showing the surprised character’s emotional reaction"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeThreeFeedback.textContent =
                        "Not quite. The close-up captures the surprise, but it removes the visitor and the character’s approaching movement from the frame.";

                    challengeThreeFeedback.classList.add(
                        "incorrect-feedback"
                    );

                    playIncorrectSound();
                }

                if (
                    selectedAnswer
                    === "medium"
                ) {
                    showChallengeImage(
                        challengeThreeImage,
                        challengeThreePlaceholder,
                        "images/challenge-3-medium.jpg",
                        "A medium shot showing the character’s reaction and movement toward the visitor"
                    );

                    challengeThreeFeedback.textContent =
                        "Correct. The medium shot balances facial reaction, body language, movement and the unexpected visitor. +100 XP";

                    challengeThreeFeedback.classList.add(
                        "correct-feedback"
                    );

                    updateXp(100);

                    challengeThreeCompleted =
                        true;

                    lockAnswers(
                        challengeThreeAnswers,
                        button
                    );

                    completeMissionButton.classList.remove(
                        "hidden"
                    );

                    playCorrectSound();
                }
            }
        );
    }
);

/* =========================================================
   BADGE SCREEN
   ========================================================= */

completeMissionButton.addEventListener(
    "click",
    function () {
        gameHud.classList.add(
            "hidden"
        );

        showScreen(
            badgeScreen
        );

        window.setTimeout(
            function () {
                playBadgeSound();
                launchConfetti(65);
            },
            220
        );
    }
);

continueReflectionButton.addEventListener(
    "click",
    function () {
        showScreen(
            reflectionScreen
        );
    }
);

/* =========================================================
   REFLECTION
   ========================================================= */

reflectionText.addEventListener(
    "input",
    function () {
        characterCount.textContent =
            reflectionText.value.length;

        if (
            reflectionFeedback.textContent
        ) {
            reflectionFeedback.textContent =
                "";
        }
    }
);

document
    .querySelectorAll(
        'input[name="reflection-answer"]'
    )
    .forEach(
        function (answer) {
            answer.addEventListener(
                "change",
                function () {
                    reflectionFeedback.textContent =
                        "";
                }
            );
        }
    );

submitReflectionButton.addEventListener(
    "click",
    function () {
        const selectedReflection =
            document.querySelector(
                'input[name="reflection-answer"]:checked'
            );

        const writtenReflection =
            reflectionText.value.trim();

        reflectionFeedback.textContent =
            "";

        if (!selectedReflection) {
            reflectionFeedback.textContent =
                "Choose one shot size before submitting your reflection.";

            playIncorrectSound();

            return;
        }

        if (
            writtenReflection.length
            < 10
        ) {
            reflectionFeedback.textContent =
                "Add a brief explanation of at least 10 characters.";

            playIncorrectSound();

            reflectionText.focus();

            return;
        }

        finalXpDisplay.textContent =
            xp;

        showScreen(
            completionScreen
        );

        window.setTimeout(
            function () {
                playCompletionSound();
                launchConfetti(110);
            },
            180
        );
    }
);

/* =========================================================
   REPLAY
   ========================================================= */

playAgainButton.addEventListener(
    "click",
    function () {
        resetGame();
    }
);

/* =========================================================
   KEYBOARD SHORTCUTS
   A, B AND C SELECT ANSWERS
   ========================================================= */

document.addEventListener(
    "keydown",
    function (event) {
        const activeTag =
            document.activeElement
                ?.tagName
                ?.toLowerCase();

        if (
            activeTag === "textarea"
            || activeTag === "input"
        ) {
            return;
        }

        const key =
            event.key.toLowerCase();

        if (
            !["a", "b", "c"].includes(key)
        ) {
            return;
        }

        let activeButtons = null;

        if (
            !challengeOneScreen.classList.contains(
                "hidden"
            )
        ) {
            activeButtons =
                challengeOneAnswers;
        }

        if (
            !challengeTwoScreen.classList.contains(
                "hidden"
            )
        ) {
            activeButtons =
                challengeTwoAnswers;
        }

        if (
            !challengeThreeScreen.classList.contains(
                "hidden"
            )
        ) {
            activeButtons =
                challengeThreeAnswers;
        }

        if (!activeButtons) {
            return;
        }

        const keyIndex = {
            a: 0,
            b: 1,
            c: 2
        }[key];

        const selectedButton =
            activeButtons[keyIndex];

        if (
            selectedButton
            && !selectedButton.disabled
        ) {
            selectedButton.click();
        }
    }
);

/* =========================================================
   INITIALISATION
   ========================================================= */

updateSoundControl();
updateChallengeProgress(1);
runLoadingSequence();

/* =========================================================
   RESPONSIVE OPTION FEEDBACK POSITION
   Moves feedback below the selected answer on tablets/phones
   ========================================================= */

function positionFeedbackBelowAnswer(
    selectedButton,
    feedbackElement
) {
    const tabletOrPhone =
        window.matchMedia(
            "(max-width: 900px)"
        ).matches;

    if (!tabletOrPhone) {
        return;
    }

    const answerGrid =
        selectedButton.closest(
            ".answer-grid"
        );

    if (!answerGrid) {
        return;
    }

    /*
       Insert the feedback immediately after
       the answer selected by the learner.
    */

    answerGrid.insertBefore(
        feedbackElement,
        selectedButton.nextSibling
    );
}

function restoreDesktopFeedbackPositions() {
    const desktopView =
        window.matchMedia(
            "(min-width: 901px)"
        ).matches;

    if (!desktopView) {
        return;
    }

    const challengeConfigurations = [
        {
            screen:
                challengeOneScreen,

            feedback:
                challengeOneFeedback,

            button:
                nextChallengeButton
        },
        {
            screen:
                challengeTwoScreen,

            feedback:
                challengeTwoFeedback,

            button:
                thirdChallengeButton
        },
        {
            screen:
                challengeThreeScreen,

            feedback:
                challengeThreeFeedback,

            button:
                completeMissionButton
        }
    ];

    challengeConfigurations.forEach(
        function (configuration) {
            /*
               Restore feedback to its original HTML
               location on laptop and desktop screens.
               CSS then displays it between the prompt
               and the scene image.
            */

            configuration.screen.insertBefore(
                configuration.feedback,
                configuration.button
            );
        }
    );
}

/* Challenge 1 responsive feedback */

challengeOneAnswers.forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                positionFeedbackBelowAnswer(
                    button,
                    challengeOneFeedback
                );
            }
        );
    }
);

/* Challenge 2 responsive feedback */

challengeTwoAnswers.forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                positionFeedbackBelowAnswer(
                    button,
                    challengeTwoFeedback
                );
            }
        );
    }
);

/* Challenge 3 responsive feedback */

challengeThreeAnswers.forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                positionFeedbackBelowAnswer(
                    button,
                    challengeThreeFeedback
                );
            }
        );
    }
);

/* Restore the desktop arrangement when screen size changes */

window.addEventListener(
    "resize",
    function () {
        restoreDesktopFeedbackPositions();
    }
);