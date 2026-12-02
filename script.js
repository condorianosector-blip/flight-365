const $ = (id) => document.getElementById(id);
const screens = ["password-screen", "welcome-screen", "challenge-screen", "memory-screen", "final-screen", "letter-screen"];

function showScreen(id) {
  screens.forEach((screenId) => $(screenId).classList.toggle("active", screenId === id));
  window.scrollTo({ top: 0, behavior: "instant" });
}

const questions = [
  {
    stage: "PRE-FLIGHT",
    title: "Let's begin with a giant.",
    prompt: "Which aircraft is recognized as the world's largest passenger airliner?",
    answers: ["Boeing 747", "Airbus A380", "Boeing 777", "Airbus A350"],
    correct: 1,
    hint: "Think of the aircraft with two full-length passenger decks. It is made by the European aircraft manufacturer Airbus.",
    success: "Correct, Mi Amor. Your flight is cleared for departure."
  },
  {
    stage: "CRUISING ALTITUDE",
    title: "A little aviation mystery.",
    prompt: "Despite being called a “black box,” what color are an aircraft's flight recorders usually painted?",
    answers: ["Black", "Bright orange", "Dark blue", "Silver"],
    correct: 1,
    hint: "They need to be easy to spot among wreckage or in water. Their color is much brighter than their nickname suggests.",
    success: "That's right. A bright color makes them easier to find."
  },
  {
    stage: "FINAL APPROACH",
    title: "One last detail.",
    prompt: "Why is there a tiny hole in the inner pane of many airplane windows?",
    answers: ["To let fresh air into the cabin", "To help equalize pressure between window panes", "To drain condensation outside", "To reduce engine noise"],
    correct: 1,
    hint: "It helps manage the pressure difference across the window assembly. It also helps reduce fogging.",
    success: "Exactly. You made it through all three challenges."
  }
];

const memories = [
  { heading: "A little moment, just for us.", caption: "One of the many little moments I want to keep.", image: "assets/memory-1.jpg", alt: "A photo booth strip of us sharing playful and affectionate moments" },
  { heading: "A moment worth keeping.", caption: "I hope we get to grow past our differences every time.", image: "assets/memory-2.jpg", alt: "A photo of you smiling together over a drink" },
  { heading: "My favorite photo", caption: "We look so good together, I'm so happy.", image: "assets/memory-3.jpg", alt: "A portrait of us together" }
];

let currentQuestion = 0;

$("password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const entered = $("flight-code").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (entered === "BOEING787") {
    $("password-error").textContent = "";
    showScreen("welcome-screen");
  } else {
    $("password-error").textContent = "Not quite, Mi Amor. Try again.";
    $("flight-code").focus();
  }
});

$("open-welcome").addEventListener("click", () => {
  currentQuestion = 0;
  renderQuestion();
  showScreen("challenge-screen");
});

function renderQuestion() {
  const q = questions[currentQuestion];
  $("stage-label").textContent = q.stage;
  $("stage-count").textContent = `${String(currentQuestion + 1).padStart(2, "0")} / 03`;
  $("progress-fill").style.width = `${((currentQuestion + 1) / 3) * 100}%`;
  $("question-title").textContent = q.title;
  $("question-prompt").textContent = q.prompt;
  $("answer-feedback").textContent = "";
  $("hint-box").hidden = true;
  $("hint-box").textContent = "";
  $("answers").innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = `${String.fromCharCode(65 + index)}.  ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    $("answers").appendChild(button);
  });
}

function chooseAnswer(index) {
  const q = questions[currentQuestion];
  const buttons = [...$("answers").querySelectorAll("button")];
  if (index === q.correct) {
    buttons.forEach((button) => button.disabled = true);
    $("answer-feedback").textContent = q.success;
    window.setTimeout(() => revealMemory(), 650);
  } else {
    $("answer-feedback").textContent = "Not quite, Mi Amor. Give it another try.";
    $("hint-box").innerHTML = `<strong>A little hint:</strong> ${q.hint}`;
    $("hint-box").hidden = false;
  }
}

function revealMemory() {
  const memory = memories[currentQuestion];
  $("memory-heading").textContent = memory.heading;
  $("memory-caption").textContent = memory.caption;
  $("memory-image").src = memory.image;
  $("memory-image").alt = memory.alt;
  $("continue-flight").textContent = currentQuestion === 2 ? "Continue to our destination  →" : "Continue the journey  →";
  showScreen("memory-screen");
}

$("continue-flight").addEventListener("click", () => {
  if (currentQuestion < 2) {
    currentQuestion += 1;
    renderQuestion();
    showScreen("challenge-screen");
  } else {
    showScreen("final-screen");
  }
});

$("open-final-letter").addEventListener("click", () => showScreen("letter-screen"));
