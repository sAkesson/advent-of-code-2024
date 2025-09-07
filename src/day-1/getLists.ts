import { getInput } from '../util/getInput';

export const getLists = () => {
    const input = getInput(__dirname);

    const inputArray = input.split('\n').map(line => line.split(' ').filter(item => item !== ''));

    const leftList = inputArray.map(line => Number(line[0]));
    const rightList = inputArray.map(line => Number(line[1]));
    return { leftList, rightList };
}