// math.test.js

// Functions to test
function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

// Test suite
describe('Math Operations', () => {
    test('subtract 5 - 3 to equal 2', () => {
        expect(subtract(5, 3)).toBe(2);
    });

    test('multiply 4 * 3 to equal 12', () => {
        expect(multiply(4, 3)).toBe(12);
    });
});

