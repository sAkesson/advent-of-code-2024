import { getLists } from './getLists';

const { leftList, rightList } = getLists();

const values = leftList.map((num) => {
  const allInstances = rightList.filter(n => n === num);
  return num * allInstances.length ;
});
const sum = values.reduce((acc, curr) => acc + curr, 0);
console.log('Distance:', sum); 