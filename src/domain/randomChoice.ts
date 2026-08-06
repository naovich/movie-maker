export function pickRandom<T>(
  options: readonly T[],
  random: () => number = Math.random,
): T {
  if (!options.length) throw new Error("Cannot pick a value from an empty catalog");
  return options[Math.floor(random() * options.length)];
}
