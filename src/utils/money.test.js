// Unit test for formatMoney function

import { describe, expect, it } from "vitest";
import { formatMoney } from "./money";

describe('formatMoney', () => {
    it('formats 1999 cents to $19.99', () => {
        expect(formatMoney(1999)).toBe('$19.99');
    });
    
    it('formats 100 cents to $1.00', () => {
        expect(formatMoney(100)).toBe('$1.00');
    });
});

// To run this test, use the command:
// npx vitest run src/utils/money.test.js
// OR
// npx vitest --watch to run test in watch mode