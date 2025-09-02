const { expect } = require("chai");
const { generatePassword, evaluateStrength } = require("./password");

describe("Password core functions", () => {
  it("generates a password of the requested length", () => {
    const pwd = generatePassword(10, "low"); 
    expect(pwd).to.be.a("string");
    expect(pwd.length).to.equal(10);
  });

  it("throws for invalid length", () => {
    expect(() => generatePassword(0, "low")).to.throw("Invalid length");
    expect(() => generatePassword("abc", "low")).to.throw("Invalid length");
  });

  it("throws for invalid strength", () => {
    expect(() => generatePassword(8, "bad")).to.throw("Invalid strength level");
  });

  it("low strength uses only lowercase letters", () => {
    const pwd = generatePassword(12, "low");
    expect(/^[a-z]+$/.test(pwd)).to.be.true;
  });

  it("medium strength uses only alphanumeric characters", () => {
    const pwd = generatePassword(12, "medium");
    expect(/^[a-zA-Z0-9]+$/.test(pwd)).to.be.true;
  });

  it("high strength can include symbols (statistical check)", () => {
    const samples = Array.from({ length: 8 }, () => generatePassword(20, "high"));
    const anyHasSymbol = samples.some((s) => /[^a-zA-Z0-9]/.test(s));
    expect(anyHasSymbol).to.be.true;
  });

  it("evaluateStrength returns a number between 0 and 100", () => {
    const score = evaluateStrength("medium", 12);
    expect(score).to.be.a("number");
    expect(score).to.be.within(0, 100);
  });
});
