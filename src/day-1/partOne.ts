import { getLists } from './getLists';

const { leftList, rightList } = getLists();
const sortedLeftList = leftList.sort();
const sortedRightList = rightList.sort();

const diff = sortedLeftList.map((num, index) => Math.abs(num - sortedRightList[index]));
const sum = diff.reduce((acc, curr) => acc + curr, 0);

console.log('Distance:', sum);