/**
 * Returns a new array with the items in random order (Fisher-Yates)
 * @param random number in [0, 1), injectable for tests
 */
export const shuffle = <T>(items: readonly T[], random: () => number = Math.random): T[] => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j] as T, result[i] as T];
    }
    return result;
};
