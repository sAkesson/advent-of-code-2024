import { debug } from "../../util";
import { SortingOrder } from "../model/SortingOrder";


const isSafeSortingOrder = (order: SortingOrder, firstNumber: number, secondNumber: number) => {
  if (order === SortingOrder.ASC && firstNumber > secondNumber) {
    debug(`Inconsistent sorting order: ${order}`);
    return false;
  }
  if (order === SortingOrder.DESC && firstNumber < secondNumber) {
    debug(`Inconsistent sorting order: ${order}`);
    return false;
  } 
  return true; 
}


 const isSafeDiff = (firstNumber: number, secondNumber: number) => {
  const diff = Math.abs(firstNumber - secondNumber);
  if(diff > 3 || diff === 0) {
    debug(`Difference too big or zero: ${diff}`);
    return false;
  }
  return true;
}

export const allComparisonsAreSafe = (sortingOrder: SortingOrder, firstNumber: number, secondNumber: number) => {
  return isSafeSortingOrder(sortingOrder, firstNumber, secondNumber) && isSafeDiff(firstNumber, secondNumber);
}
