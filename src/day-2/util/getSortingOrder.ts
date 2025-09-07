import { SortingOrder } from "../model/SortingOrder";

// This function is an assumption that numbers should generally increase or decrease
// If lists of numbers are all the same, or all over the place the "isSafeXX" will handle it
export const getSortingOrder = (firstNumber: number, secondLastNumber: number, lastNumber: number) => {
  if (firstNumber < secondLastNumber && firstNumber < lastNumber) {
    return SortingOrder.ASC;
  }
  if (firstNumber > secondLastNumber && firstNumber > lastNumber) {
    return SortingOrder.DESC;
  }
  if (firstNumber < secondLastNumber || firstNumber < lastNumber) {
    return SortingOrder.ASC;
  }
  if (firstNumber > secondLastNumber || firstNumber > lastNumber) {
    return SortingOrder.DESC;
  }

  return SortingOrder.ASC;
}