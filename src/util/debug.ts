import 'dotenv/config';
import * as fs from 'fs';
import * as path from 'path';

const enabled = process.env.DEBUG === 'true' || process.argv.includes('--debug');

export const debug = (message: string) => {
  if (enabled) {
    console.log(message);
    writeToFile(message);
  }
};

const writeToFile = (message: string) => {
  const logFilePath = path.resolve(__dirname, '../debug.log');
  fs.appendFileSync(logFilePath, message + '\n', 'utf-8');
};