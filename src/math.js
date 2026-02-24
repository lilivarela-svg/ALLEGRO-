/**
 * MathUtils — simple numeric helper functions.
 *
 * This module is intentionally small to serve as a clear demonstration
 * target for the QA test agent.
 */

'use strict';

/**
 * Adds two numbers together.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {TypeError} if either argument is not a finite number
 */
function add(a, b) {
  if (typeof a !== 'number' || !isFinite(a)) {
    throw new TypeError(`Expected a finite number for 'a', got ${typeof a}`);
  }
  if (typeof b !== 'number' || !isFinite(b)) {
    throw new TypeError(`Expected a finite number for 'b', got ${typeof b}`);
  }
  return a + b;
}

/**
 * Subtracts b from a.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {TypeError} if either argument is not a finite number
 */
function subtract(a, b) {
  if (typeof a !== 'number' || !isFinite(a)) {
    throw new TypeError(`Expected a finite number for 'a', got ${typeof a}`);
  }
  if (typeof b !== 'number' || !isFinite(b)) {
    throw new TypeError(`Expected a finite number for 'b', got ${typeof b}`);
  }
  return a - b;
}

/**
 * Multiplies two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {TypeError} if either argument is not a finite number
 */
function multiply(a, b) {
  if (typeof a !== 'number' || !isFinite(a)) {
    throw new TypeError(`Expected a finite number for 'a', got ${typeof a}`);
  }
  if (typeof b !== 'number' || !isFinite(b)) {
    throw new TypeError(`Expected a finite number for 'b', got ${typeof b}`);
  }
  return a * b;
}

/**
 * Divides a by b.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {TypeError}  if either argument is not a finite number
 * @throws {RangeError} if b is zero
 */
function divide(a, b) {
  if (typeof a !== 'number' || !isFinite(a)) {
    throw new TypeError(`Expected a finite number for 'a', got ${typeof a}`);
  }
  if (typeof b !== 'number' || !isFinite(b)) {
    throw new TypeError(`Expected a finite number for 'b', got ${typeof b}`);
  }
  if (b === 0) {
    throw new RangeError('Division by zero is not allowed');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
