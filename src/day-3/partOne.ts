import { getInput, debug } from "../util";
import { getAllMulCalcsFromInput } from "./util/getAllMulCalcsFromInput";
import { multiply } from "./util/multiply";

const input = getInput(__dirname);

const instructions = getAllMulCalcsFromInput(input);
const results = instructions.reduce((acc, curr) => {
  const numbers = curr.match(/\d+/gm);
  if(numbers && numbers.length === 2) {
    const result = multiply(Number(numbers[0]), Number(numbers[1]));
    debug(`Multiplying ${numbers[0]} and ${numbers[1]} to get ${result}`);
    return acc + result;
  }
  return acc;
}, 0);
console.log('Result: ', results);

