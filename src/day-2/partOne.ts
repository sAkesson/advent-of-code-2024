import { getInput, debug } from "../util";
import { getSortingOrder, isLineSafe } from "./util";

const input = getInput(__dirname);

const inputArray = input.split('\n').map(line => line.split(' ').filter(item => item !== ''));
const safeOptions = inputArray.map(line => {
  const numbers = line.map(item => Number(item));
  let sortingOrder = getSortingOrder(numbers[0], numbers[numbers.length - 2], numbers[numbers.length - 1]);
  debug(`Checking line: ${line.join(' ')}, determined sorting order: ${sortingOrder}`);
  return isLineSafe(numbers, sortingOrder);;
}).filter(option => option === true).length;


console.log('Safe options: ', safeOptions);