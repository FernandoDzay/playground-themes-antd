/** Generador pseudoaleatorio con semilla: los datos de la demo son siempre los mismos. */
export function createRandom(seed: number) {
    let state = seed >>> 0;
    const next = () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
        next,
        int: (min: number, max: number) => Math.floor(next() * (max - min + 1)) + min,
        pick: <T,>(list: readonly T[]): T => list[Math.floor(next() * list.length)],
        some: <T,>(list: readonly T[], max: number): T[] => {
            const count = Math.floor(next() * (max + 1));
            return [...list].sort(() => next() - 0.5).slice(0, count);
        },
        chance: (probability: number) => next() < probability,
    };
}
