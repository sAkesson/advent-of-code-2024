import { getInput, debug } from "../util";
import { getSortingOrder, isLineSafe } from "./util";

const input = getInput(__dirname);

const inputArray = input.split('\n').map(line => line.split(' ').filter(item => item !== ''));
const safeOptions = inputArray.map(line => {
  const numbers = line.map(item => Number(item));
  let sortingOrder = getSortingOrder(numbers[0], numbers[numbers.length - 2], numbers[numbers.length - 1]);
  debug(`Checking line: ${line.join(' ')}, determined sorting order: ${sortingOrder}`);
  const isFullRunSafe = isLineSafe(numbers, sortingOrder);
 
  if(isFullRunSafe) {
    debug(`Full run is safe for line: ${line.join(' ')}`);
    return true;
  }

  const safeRuns = [];
  for (let i = 0; i < numbers.length; i++) {
    const listWithoutCurrentIndex = numbers.filter((_, index) => index !== i);
    debug(`Partial run: ${listWithoutCurrentIndex.join(' ')}`);
    const isRunSafe = isLineSafe(listWithoutCurrentIndex, sortingOrder);
    safeRuns.push(isRunSafe);
  }
  const amountOfSafeRuns = safeRuns.filter(run => run === true).length;
  debug(`Amount of safe runs: ${amountOfSafeRuns}`);
  return amountOfSafeRuns >= 1;
}).filter(option => option === true).length;


console.log('Safe options: ', safeOptions);