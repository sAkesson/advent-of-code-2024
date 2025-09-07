import { debug } from "../../util";
import { SortingOrder } from "../model/SortingOrder";
import { allComparisonsAreSafe } from "./allComparisonsAreSafe";

export const isLineSafe = (numbers: number[], sortingOrder: SortingOrder) => {
  let isSafe = false;
  for (let i = 1; i < numbers.length; i++) {
    if(!allComparisonsAreSafe(sortingOrder, numbers[i - 1], numbers[i])) {
      debug(`Breaking due to unsafe comparison ${numbers[i - 1]} and ${numbers[i]} at index ${i}`);
      break;
    }
    if(i === numbers.length - 1) {
      isSafe = true;
    }
  }
  return isSafe;
};