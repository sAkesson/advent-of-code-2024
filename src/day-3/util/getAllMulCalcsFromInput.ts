export const getAllMulCalcsFromInput = (input: string): string[] => {
  const regex = /mul\(\d*,\d*\)/gm;
  return input.match(regex) || [];
}