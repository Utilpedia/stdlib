import { describe, it, expect } from "vitest";
import { degToRad, radToDeg, normalizeAngle } from "../../src/core/angles.js";

describe("degToRad", () => {
  it("converts common angles", () => {
    expect(degToRad(0)).toBe(0);
    expect(degToRad(90)).toBeCloseTo(Math.PI / 2);
    expect(degToRad(180)).toBeCloseTo(Math.PI);
    expect(degToRad(360)).toBeCloseTo(Math.PI * 2);
  });

  it("converts negative angles", () => {
    expect(degToRad(-90)).toBeCloseTo(-Math.PI / 2);
    expect(degToRad(-180)).toBeCloseTo(-Math.PI);
  });

  it("converts 45 degrees", () => {
    expect(degToRad(45)).toBeCloseTo(Math.PI / 4);
  });

  it("converts angles greater than 360", () => {
    expect(degToRad(720)).toBeCloseTo(Math.PI * 4);
  });
});

describe("radToDeg", () => {
  it("converts common angles", () => {
    expect(radToDeg(0)).toBe(0);
    expect(radToDeg(Math.PI / 2)).toBeCloseTo(90);
    expect(radToDeg(Math.PI)).toBeCloseTo(180);
    expect(radToDeg(Math.PI * 2)).toBeCloseTo(360);
  });

  it("converts negative angles", () => {
    expect(radToDeg(-Math.PI / 2)).toBeCloseTo(-90);
    expect(radToDeg(-Math.PI)).toBeCloseTo(-180);
  });

  it("is the inverse of degToRad", () => {
    const degrees = 45;
    expect(radToDeg(degToRad(degrees))).toBeCloseTo(degrees);
  });
});

describe("normalizeAngle", () => {
  it("keeps angles in [0, 360) unchanged", () => {
    expect(normalizeAngle(0)).toBe(0);
    expect(normalizeAngle(90)).toBe(90);
    expect(normalizeAngle(180)).toBe(180);
    expect(normalizeAngle(359)).toBe(359);
  });

  it("normalizes 360 to 0", () => {
    expect(normalizeAngle(360)).toBe(0);
  });

  it("normalizes angles greater than 360", () => {
    expect(normalizeAngle(450)).toBe(90);
    expect(normalizeAngle(720)).toBe(0);
    expect(normalizeAngle(810)).toBe(90);
  });

  it("normalizes negative angles", () => {
    expect(normalizeAngle(-90)).toBe(270);
    expect(normalizeAngle(-180)).toBe(180);
    expect(normalizeAngle(-270)).toBe(90);
    expect(normalizeAngle(-360)).toBe(0);
  });

  it("normalizes large negative angles", () => {
    expect(normalizeAngle(-450)).toBe(270);
    expect(normalizeAngle(-720)).toBe(0);
  });
});
