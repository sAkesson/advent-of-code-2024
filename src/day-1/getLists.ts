import * as fs from 'fs';
import * as path from 'path';

export const getLists = () => {
    const inputFilePath = path.resolve(__dirname, 'input.txt');
    const input = fs.readFileSync(inputFilePath, 'utf-8');

    const inputArray = input.split('\n').map(line => line.split(' ').filter(item => item !== ''));

    const leftList = inputArray.map(line => Number(line[0]));
    const rightList = inputArray.map(line => Number(line[1]));
    return { leftList, rightList };
}