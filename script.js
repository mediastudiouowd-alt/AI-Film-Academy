const startScreen =
    document.getElementById(
        "start-screen"
    );

const missionScreen =
    document.getElementById(
        "mission-screen"
    );

const challengeOneScreen =
    document.getElementById(
        "challenge-one-screen"
    );

const challengeTwoScreen =
    document.getElementById(
        "challenge-two-screen"
    );

const challengeThreeScreen =
    document.getElementById(
        "challenge-three-screen"
    );

const badgeScreen =
    document.getElementById(
        "badge-screen"
    );

const reflectionScreen =
    document.getElementById(
        "reflection-screen"
    );

const completionScreen =
    document.getElementById(
        "completion-screen"
    );

const gameHud =
    document.getElementById(
        "game-hud"
    );

const xpDisplay =
    document.getElementById(
        "xp-display"
    );

const challengeProgress =
    document.getElementById(
        "challenge-progress"
    );

const progressFill =
    document.getElementById(
        "progress-fill"
    );

const finalXpDisplay =
    document.getElementById(
        "final-xp-display"
    );

const soundToggle =
    document.getElementById(
        "sound-toggle"
    );

const challengeOnePlaceholder =
    document.getElementById(
        "challenge-one-placeholder"
    );

const challengeOneImage =
    document.getElementById(
        "challenge-one-image"
    );

const challengeTwoPlaceholder =
    document.getElementById(
        "challenge-two-placeholder"
    );

const challengeTwoImage =
    document.getElementById(
        "challenge-two-image"
    );

const challengeThreePlaceholder =
    document.getElementById(
        "challenge-three-placeholder"
    );

const challengeThreeImage =
    document.getElementById(
        "challenge-three-image"
    );

const startButton =
    document.getElementById(
        "start-button"
    );

const continueButton =
    document.getElementById(
        "continue-button"
    );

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

const challengeOneAnswers =
    document.querySelectorAll(
        ".challenge-one-answer"
    );

const challengeTwoAnswers =
    document.querySelectorAll(
        ".challenge-two-answer"
    );

const challengeThreeAnswers =
    document.querySelectorAll(
        ".challenge-three-answer"
    );

const challengeOneFeedback =
    document.getElementById(
        "challenge-one-feedback"
    );

const challengeTwoFeedback =
    document.getElementById(
        "challenge-two-feedback"
    );

const challengeThreeFeedback =
    document.getElementById(
        "challenge-three-feedback"
    );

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

let xp = 0;

let challengeOneCompleted = false;
let challengeTwoCompleted = false;
let challengeThreeCompleted = false;

let soundEnabled = false;
let audioContext = null;
let ambientOscillator = null;
let ambientGain = null;

function showScreen(
    screenToShow
) {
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

function updateChallengeProgress(
    challengeNumber
) {
    challengeProgress.textContent =
        "CHALLENGE "
        + challengeNumber
        + " OF 3";

    const percentage =
        challengeNumber
        / 3
        * 100;

    progressFill.style.width =
        percentage + "%";
}

function updateXp(
    amount
) {
    xp = xp + amount;

    xpDisplay.textContent = xp;
}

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

function createAudioContext() {
    if (!audioContext) {
        audioContext =
            new (
                window.AudioContext
                || window.webkitAudioContext
            )();
    }

    if (
        audioContext.state
        === "suspended"
    ) {
        audioContext.resume();
    }
}

function playTone(
    frequency,
    duration,
    type,
    volume
) {
    if (!soundEnabled) {
        return;
    }

    createAudioContext();

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.type =
        type || "sine";

    oscillator.frequency.setValueAtTime(
        frequency,
        audioContext.currentTime
    );

    gain.gain.setValueAtTime(
        volume || 0.05,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime
        + duration
    );

    oscillator.connect(gain);
    gain.connect(
        audioContext.destination
    );

    oscillator.start();
    oscillator.stop(
        audioContext.currentTime
        + duration
    );
}

function playClickSound() {
    playTone(
        330,
        0.08,
        "sine",
        0.025
    );
}

function playIncorrectSound() {
    playTone(
        170,
        0.18,
        "triangle",
        0.035
    );

    window.setTimeout(
        function () {
            playTone(
                130,
                0.2,
                "triangle",
                0.03
            );
        },
        90
    );
}

function playCorrectSound() {
    playTone(
        440,
        0.15,
        "sine",
        0.035
    );

    window.setTimeout(
        function () {
            playTone(
                660,
                0.2,
                "sine",
                0.04
            );
        },
        110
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
        function (
            note,
            index
        ) {
            window.setTimeout(
                function () {
                    playTone(
                        note,
                        0.35,
                        "sine",
                        0.035
                    );
                },
                index * 120
            );
        }
    );
}

function startAmbientSound() {
    if (
        !soundEnabled
        || ambientOscillator
    ) {
        return;
    }

    createAudioContext();

    ambientOscillator =
        audioContext.createOscillator();

    ambientGain =
        audioContext.createGain();

    ambientOscillator.type =
        "sine";

    ambientOscillator.frequency
        .setValueAtTime(
            55,
            audioContext.currentTime
        );

    ambientGain.gain
        .setValueAtTime(
            0.006,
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

    ambientOscillator.stop();
    ambientOscillator.disconnect();

    ambientOscillator = null;
    ambientGain = null;
}

function updateSoundButton() {
    if (soundEnabled) {
        soundToggle.textContent =
            "SOUND: ON";

        soundToggle.classList.add(
            "sound-on"
        );
    } else {
        soundToggle.textContent =
            "SOUND: OFF";

        soundToggle.classList.remove(
            "sound-on"
        );
    }
}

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
    characterCount.textContent = "0";
    reflectionFeedback.textContent = "";
}

function resetGame() {
    xp = 0;

    challengeOneCompleted = false;
    challengeTwoCompleted = false;
    challengeThreeCompleted = false;

    xpDisplay.textContent = "0";
    finalXpDisplay.textContent = "0";

    updateChallengeProgress(1);

    challengeOneFeedback.textContent = "";
    challengeTwoFeedback.textContent = "";
    challengeThreeFeedback.textContent = "";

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

    showScreen(
        startScreen
    );
}

soundToggle.addEventListener(
    "click",
    function () {
        soundEnabled =
            !soundEnabled;

        updateSoundButton();

        if (soundEnabled) {
            createAudioContext();

            startAmbientSound();

            playTone(
                520,
                0.15,
                "sine",
                0.03
            );
        } else {
            stopAmbientSound();
        }
    }
);

document.querySelectorAll(
    "button"
).forEach(
    function (button) {
        button.addEventListener(
            "click",
            function () {
                if (
                    button
                    !== soundToggle
                ) {
                    playClickSound();
                }
            }
        );
    }
);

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

/* CHALLENGE 1 */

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
                        "A wide shot of the distressed character in the room"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeOneFeedback.textContent =
                        "Not quite. The wide shot reveals more of the room, but the environment reduces access to the character's emotional reaction.";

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
                        "A medium shot of the distressed character"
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
                        "A close-up of the distressed character's emotional reaction"
                    );

                    challengeOneFeedback.textContent =
                        "Correct. A close-up reveals subtle facial emotion and creates intimacy. +100 XP";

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

/* CHALLENGE 2 */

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
                        "A close-up of the isolated character"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeTwoFeedback.textContent =
                        "Not quite. The close-up reveals emotion, but it removes most of the environment and weakens the sense of isolation.";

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
                        "A medium shot of the character inside the warehouse"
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
                        "A wide shot of the character standing alone in a large warehouse"
                    );

                    challengeTwoFeedback.textContent =
                        "Correct. The wide shot makes the character appear small within the vast environment, strongly emphasising isolation. +100 XP";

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

/* CHALLENGE 3 */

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
                        "A wide shot showing the character entering the room and discovering the visitor"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeThreeFeedback.textContent =
                        "Not quite. The wide shot clearly shows the room and both characters, but the emotional reaction becomes too distant.";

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
                        "A close-up of the surprised character"
                    );

                    button.classList.add(
                        "selected-wrong-answer"
                    );

                    challengeThreeFeedback.textContent =
                        "Not quite. The close-up captures the surprise, but it removes the visitor and the character's approaching movement from the frame.";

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
                        "A medium shot showing the character's reaction and movement toward the visitor"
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

/* BADGE */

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
            },
            250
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

/* REFLECTION */

reflectionText.addEventListener(
    "input",
    function () {
        characterCount.textContent =
            reflectionText.value.length;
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
                "Choose one shot size before submitting.";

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

            return;
        }

        finalXpDisplay.textContent =
            xp;

        playCorrectSound();

        showScreen(
            completionScreen
        );
    }
);

/* RESTART */

playAgainButton.addEventListener(
    "click",
    function () {
        resetGame();
    }
);

updateSoundButton();
updateChallengeProgress(1);