/**
 * Tests for src/math.js
 *
 * Covers:
 *  - add()      — happy path, negatives, zero, type errors
 *  - subtract() — happy path, negatives, zero, type errors
 *  - multiply() — happy path, negatives, zero, type errors
 *  - divide()   — happy path, negatives, division-by-zero, type errors
 */

'use strict';

const { add, subtract, multiply, divide } = require('../../src/math');

// ─────────────────────────────────────────────────────────────────────────────
// add()
// ─────────────────────────────────────────────────────────────────────────────
describe('MathUtils — add()', () => {
  it('returns the sum of two positive integers', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = add(a, b);

    // Assert
    expect(result).toBe(5);
  });

  it('returns a negative number when both operands are negative', () => {
    expect(add(-4, -6)).toBe(-10);
  });

  it('returns the correct sum when one operand is zero', () => {
    expect(add(0, 7)).toBe(7);
    expect(add(7, 0)).toBe(7);
  });

  it('handles floating-point operands', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  it('throws TypeError when the first argument is a string', () => {
    expect(() => add('a', 1)).toThrow(TypeError);
  });

  it('throws TypeError when the second argument is null', () => {
    expect(() => add(1, null)).toThrow(TypeError);
  });

  it('throws TypeError when either argument is NaN', () => {
    expect(() => add(NaN, 1)).toThrow(TypeError);
    expect(() => add(1, NaN)).toThrow(TypeError);
  });

  it('throws TypeError when either argument is Infinity', () => {
    expect(() => add(Infinity, 1)).toThrow(TypeError);
    expect(() => add(1, -Infinity)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// subtract()
// ─────────────────────────────────────────────────────────────────────────────
describe('MathUtils — subtract()', () => {
  it('returns the difference of two positive integers', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  it('returns a negative result when b > a', () => {
    expect(subtract(3, 7)).toBe(-4);
  });

  it('returns 0 when a equals b', () => {
    expect(subtract(5, 5)).toBe(0);
  });

  it('throws TypeError when given a non-number', () => {
    expect(() => subtract('x', 1)).toThrow(TypeError);
    expect(() => subtract(1, undefined)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// multiply()
// ─────────────────────────────────────────────────────────────────────────────
describe('MathUtils — multiply()', () => {
  it('returns the product of two positive integers', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  it('returns 0 when one factor is 0', () => {
    expect(multiply(0, 99)).toBe(0);
    expect(multiply(99, 0)).toBe(0);
  });

  it('returns a positive result when both factors are negative', () => {
    expect(multiply(-3, -4)).toBe(12);
  });

  it('returns a negative result when exactly one factor is negative', () => {
    expect(multiply(-2, 5)).toBe(-10);
  });

  it('handles decimal factors', () => {
    expect(multiply(2.5, 4)).toBeCloseTo(10);
  });

  it('throws TypeError for non-numeric arguments', () => {
    expect(() => multiply([], 1)).toThrow(TypeError);
    expect(() => multiply(1, {})).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// divide()
// ─────────────────────────────────────────────────────────────────────────────
describe('MathUtils — divide()', () => {
  it('returns the quotient of two positive integers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  it('returns a decimal when the division is not exact', () => {
    expect(divide(1, 3)).toBeCloseTo(0.3333);
  });

  it('returns a negative result when signs differ', () => {
    expect(divide(-12, 4)).toBe(-3);
  });

  it('returns a positive result when both operands are negative', () => {
    expect(divide(-8, -2)).toBe(4);
  });

  it('throws RangeError when dividing by zero', () => {
    expect(() => divide(5, 0)).toThrow(RangeError);
    expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
  });

  it('throws TypeError for non-numeric arguments', () => {
    expect(() => divide('a', 2)).toThrow(TypeError);
    expect(() => divide(2, null)).toThrow(TypeError);
  });
});
