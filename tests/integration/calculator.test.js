/**
 * Integration tests for src/calculator.js
 *
 * Covers:
 *  - Initial state
 *  - Chaining multiple operations
 *  - Each arithmetic operation individually
 *  - clear() / reset behaviour
 *  - Error propagation from the underlying MathUtils module
 */

'use strict';

const Calculator = require('../../src/calculator');

describe('Calculator', () => {
  let calc;

  // Provide a fresh Calculator instance before every test so that state
  // from one test cannot bleed into another.
  beforeEach(() => {
    calc = new Calculator();
  });

  // ── Initial state ──────────────────────────────────────────────────────────
  describe('constructor', () => {
    it('starts with a result of 0 by default', () => {
      expect(calc.result).toBe(0);
    });

    it('accepts an optional initial value', () => {
      const calcWithInit = new Calculator(100);
      expect(calcWithInit.result).toBe(100);
    });
  });

  // ── add() ──────────────────────────────────────────────────────────────────
  describe('add()', () => {
    it('adds a positive number to the result', () => {
      calc.add(5);
      expect(calc.result).toBe(5);
    });

    it('accumulates successive additions correctly', () => {
      calc.add(5);
      calc.add(3);
      expect(calc.result).toBe(8);
    });

    it('returns the Calculator instance for chaining', () => {
      expect(calc.add(1)).toBe(calc);
    });
  });

  // ── subtract() ────────────────────────────────────────────────────────────
  describe('subtract()', () => {
    it('subtracts a number from the result', () => {
      calc.add(10).subtract(4);
      expect(calc.result).toBe(6);
    });

    it('can produce a negative result', () => {
      calc.subtract(3);
      expect(calc.result).toBe(-3);
    });

    it('returns the Calculator instance for chaining', () => {
      expect(calc.subtract(1)).toBe(calc);
    });
  });

  // ── multiply() ────────────────────────────────────────────────────────────
  describe('multiply()', () => {
    it('multiplies the current result', () => {
      calc.add(4).multiply(3);
      expect(calc.result).toBe(12);
    });

    it('multiplying by zero resets the result to 0', () => {
      calc.add(99).multiply(0);
      expect(calc.result).toBe(0);
    });

    it('returns the Calculator instance for chaining', () => {
      expect(calc.multiply(2)).toBe(calc);
    });
  });

  // ── divide() ──────────────────────────────────────────────────────────────
  describe('divide()', () => {
    it('divides the current result', () => {
      calc.add(12).divide(4);
      expect(calc.result).toBe(3);
    });

    it('throws RangeError when dividing by zero', () => {
      calc.add(10);
      expect(() => calc.divide(0)).toThrow(RangeError);
    });

    it('does not mutate result when an error is thrown', () => {
      calc.add(10);
      try {
        calc.divide(0);
      } catch (_) {
        // swallow the error; we only care about the state below
      }
      expect(calc.result).toBe(10);
    });

    it('returns the Calculator instance for chaining', () => {
      calc.add(6);
      expect(calc.divide(2)).toBe(calc);
    });
  });

  // ── clear() ───────────────────────────────────────────────────────────────
  describe('clear()', () => {
    it('resets result to 0', () => {
      calc.add(50).clear();
      expect(calc.result).toBe(0);
    });

    it('resets result to a supplied value', () => {
      calc.add(50).clear(7);
      expect(calc.result).toBe(7);
    });

    it('returns the Calculator instance for chaining', () => {
      expect(calc.clear()).toBe(calc);
    });
  });

  // ── Method chaining ───────────────────────────────────────────────────────
  describe('method chaining', () => {
    it('supports a full chain of operations', () => {
      calc.add(10).subtract(2).multiply(3).divide(4);
      expect(calc.result).toBe(6);
    });

    it('clear() mid-chain resets the accumulator', () => {
      calc.add(100).clear().add(5);
      expect(calc.result).toBe(5);
    });
  });
});
