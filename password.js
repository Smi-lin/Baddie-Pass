const CHARSETS = {
  low: "abcdefghijklmnopqrstuvwxyz",
  medium: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  high: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}|;:,.<>?/",
};

function secureRandomInt(max) {
  try {
    if (
      typeof globalThis !== "undefined" &&
      globalThis.crypto &&
      typeof globalThis.crypto.getRandomValues === "function"
    ) {
      const range = 4294967296; // 2^32
      const uint32 = globalThis.crypto.getRandomValues(new Uint32Array(1))[0];
      return Math.floor((uint32 / range) * max);
    }
  } catch (e) {}

  try {
    const nodeCrypto = require && require("crypto");
    if (nodeCrypto && typeof nodeCrypto.randomInt === "function") {
      return nodeCrypto.randomInt(max);
    }

    if (nodeCrypto && typeof nodeCrypto.randomBytes === "function") {
      const bytes = nodeCrypto.randomBytes(4).readUInt32BE(0);
      return Math.floor((bytes / 0xffffffff) * max);
    }
  } catch (e) {} // fallthrough

  // Final fallback (not crypto-secure): OK for tests
  return Math.floor(Math.random() * max);
}

function generatePassword(length, strength) {
  const len = Number(length);
  if (!Number.isInteger(len) || len < 1) {
    throw new Error("Invalid length");
  }
  if (!Object.prototype.hasOwnProperty.call(CHARSETS, strength)) {
    throw new Error("Invalid strength level");
  }

  const chars = CHARSETS[strength];
  let pw = "";
  for (let i = 0; i < len; i++) {
    const idx = secureRandomInt(chars.length);
    pw += chars.charAt(idx);
  }
  return pw;
}

function evaluateStrength(strength, length) {
  let score = 0;
  if (strength === "low") score = 25;
  if (strength === "medium") score = 60;
  if (strength === "high") score = 85;
  score += Math.max(0, (Number(length) - 8) * 1.5);
  score = Math.min(100, score);
  return Math.round(score);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CHARSETS,
    secureRandomInt,
    generatePassword,
    evaluateStrength,
  };
}
if (typeof window !== "undefined") {
  window.PasswordLib = {
    CHARSETS,
    secureRandomInt,
    generatePassword,
    evaluateStrength,
  };
}
