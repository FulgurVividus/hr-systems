export function getRandomInRange(min: number, max: number): number {
  min = Math.floor(min);
  max = Math.ceil(max);

  return Math.floor(Math.random() * (max - min + 1) + min);
}
