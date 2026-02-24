/**
 * Calculator — a stateful arithmetic accumulator.
 *
 * Wraps the MathUtils primitives behind a simple chainable interface and
 * serves as an integration-test target for the QA test agent.
 */

'use strict';

const { add, subtract, multiply, divide } = require('./math');

class Calculator {
  constructor(initialValue = 0) {
    this.result = initialValue;
  }

  /** Adds n to the current result. */
  add(n) {
    this.result = add(this.result, n);
    return this;
  }

  /** Subtracts n from the current result. */
  subtract(n) {
    this.result = subtract(this.result, n);
    return this;
  }

  /** Multiplies the current result by n. */
  multiply(n) {
    this.result = multiply(this.result, n);
    return this;
  }

  /** Divides the current result by n. */
  divide(n) {
    this.result = divide(this.result, n);
    return this;
  }

  /** Resets the accumulator to 0 (or a supplied value). */
  clear(value = 0) {
    this.result = value;
    return this;
  }
}

module.exports = Calculator;
