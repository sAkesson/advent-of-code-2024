import * as fs from 'fs';
import * as path from 'path';

export const getInput = (callerDir: string, relativePath: string = 'input.txt') => {
    const inputFilePath = path.resolve(callerDir, relativePath);
    const input = fs.readFileSync(inputFilePath, 'utf-8');
    return input;
}