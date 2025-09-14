export const getActiveSections = (input: string): string[] => {
  const regex = /do\(\)(.*?)(?=don't\(\)|$)/gs;
  return input.match(regex) || [];
}
