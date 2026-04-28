const { calculate } = require('../script.js');

describe('Interest Calculator', function() {
  it('should calculate simple interest correctly', function() {
    expect(calculate(1000, 5, 2, 'simple')).toBe(100);
  });

  it('should calculate compound interest correctly', function() {
    expect(calculate(1000, 10, 1, 'compound')).toBeCloseTo(100, 1);
  });
});