/* 🔊 SOUND EFFECTS */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(freq, dur = 0.15) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.value = freq;
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  osc.stop(audioCtx.currentTime + dur);
}

const clickSound = () => playSound(400, 0.05);
const successSound = () => playSound(800);
const errorSound = () => playSound(200);

/* ⏱ TIMER */
let timeLeft = 300;
const timer = setInterval(() => {
  timeLeft--;
  document.getElementById("time").innerText = timeLeft;

  if (timeLeft === 30) document.body.classList.add("panic");

  if (timeLeft <= 0) {
    errorSound();
    alert("❌ SYSTEM LOCKED");
    location.reload();
  }
}, 1000);

/* 🔐 LEVEL 1 */
let pin = Math.floor(Math.random() * 10) + 1000;
let attempts = 3;

function checkPin() {
  clickSound();
  const val = Number(pinInput.value);
  if (val === pin) {
    pinMsg.innerText = "✅ PIN ACCEPTED";
    successSound();
    unlock("level1", "level2");
    generateLogic();   // create new firewall rule
  } else {
    attempts--;
    pinMsg.innerText = `❌ WRONG PIN | Attempts left: ${attempts}`;
    errorSound();
    shake();
    if (attempts === 0) location.reload();
  }
}

/* 🧠 LEVEL 2 (RANDOMIZED) */
let correctLogicAnswer = 0;

function generateLogic() {
  const a = Math.round(Math.random());
  const b = Math.round(Math.random());
  const ops = ["AND", "OR", "XOR"];
  const op = ops[Math.floor(Math.random() * ops.length)];

  if (op === "AND") correctLogicAnswer = a & b;
  if (op === "OR")  correctLogicAnswer = a | b;
  if (op === "XOR") correctLogicAnswer = a ^ b;

  logicQuestion.innerText = `Firewall Rule: ${a} ${op} ${b} = ?`;
}

function checkLogic() {
  clickSound();
  const val = Number(logicInput.value);
  if (val === correctLogicAnswer) {
    logicMsg.innerText = "✅ RULE ACCEPTED";
    successSound();
    unlock("level2", "level3");
  } else {
    logicMsg.innerText = "❌ RULE VIOLATION";
    errorSound();
    shake();
  }
}

/* 🔑 LEVEL 3 */
function checkRiddle() {
  clickSound();
  const val = riddleInput.value.trim().toLowerCase();
  if (val === "echo") {
    riddleMsg.innerText = "✅ PASSWORD VERIFIED";
    successSound();
    unlock("level3", "win");
    clearInterval(timer);
  } else {
    riddleMsg.innerText = "❌ ACCESS DENIED";
    errorSound();
    shake();
  }
}

/* 🎮 UTILITIES */
function unlock(curr, next) {
  const c = document.getElementById(curr);
  c.classList.add("unlock");
  setTimeout(() => {
    c.classList.add("hidden");
    document.getElementById(next).classList.remove("hidden");
  }, 600);
}

function shake() {
  const box = document.querySelector(".container");
  box.classList.add("shake");
  setTimeout(() => box.classList.remove("shake"), 300);
}
