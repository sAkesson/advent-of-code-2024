import { getInput, debug } from "../util";
import { getAllMulCalcsFromInput } from "./util/getAllMulCalcsFromInput";
import { getActiveSections } from "./util/getActiveSections";
import { multiply } from "./util/multiply";

const input = getInput(__dirname);

const getDoOperations = getActiveSections(input);

const sumOfEachSession = getDoOperations.map(section => {
  const instructions = getAllMulCalcsFromInput(section);
  return instructions.reduce((acc, curr) => {
    const numbers = curr.match(/\d+/gm);
    if(numbers && numbers.length === 2) {
      const result = multiply(Number(numbers[0]), Number(numbers[1]));
      debug(`Multiplying ${numbers[0]} and ${numbers[1]} to get ${result}`);
      return acc + result;
    }
    return acc;
  }, 0);
});

const totalSum = sumOfEachSession.reduce((acc, curr) => acc + curr, 0);

console.log(totalSum);
