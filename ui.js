const lengthInput = document.getElementById("length");
const strengthSelect = document.getElementById("strength");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const passwordOutput = document.getElementById("passwordOutput");
const meterFill = document.getElementById("meterFill");
const strengthText = document.getElementById("strengthText");

function updateMeter(score) {
  meterFill.style.width = `${score}%`;
  if (score < 40) {
    meterFill.style.background = "linear-gradient(90deg,#ff6b6b,#ff9b9b)";
  } else if (score < 70) {
    meterFill.style.background = "linear-gradient(90deg,#ffd166,#ffb86b)";
  } else if (score < 90) {
    meterFill.style.background = "linear-gradient(90deg,#8ef56e,#3fe87a)";
  } else {
    meterFill.style.background = "linear-gradient(90deg,#a86bff,#ff4da6)";
  }
}

function onGenerate() {
  const length = Math.max(4, Math.min(64, Number(lengthInput.value) || 12));
  const strength = strengthSelect.value;
  const pwd = window.PasswordLib.generatePassword(length, strength);
  passwordOutput.value = pwd;

  const score = window.PasswordLib.evaluateStrength(strength, length);
  updateMeter(score);

  strengthText.textContent = strength.toUpperCase();
}

async function copyPassword() {
  const text = passwordOutput.value;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
  } catch (err) {
    copyBtn.textContent = "Copy (fail)";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
  }
}

generateBtn.addEventListener("click", onGenerate);
copyBtn.addEventListener("click", copyPassword);

onGenerate();
