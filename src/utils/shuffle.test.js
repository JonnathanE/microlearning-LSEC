import { shuffle } from './shuffle';

describe('shuffle', () => {
    test('keeps the same items without changing the original array', () => {
        const items = ['a', 'b', 'c', 'd'];
        const result = shuffle(items);
        expect([...result].sort()).toEqual(items);
        expect(items).toEqual(['a', 'b', 'c', 'd']);
    });

    test('can put any item first', () => {
        expect(shuffle(['correct', 'wrong'], () => 0)).toEqual(['wrong', 'correct']);
        expect(shuffle(['correct', 'wrong'], () => 0.99)).toEqual(['correct', 'wrong']);
    });
});
