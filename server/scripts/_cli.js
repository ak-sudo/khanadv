import { parseArgs } from 'node:util';
import readline from 'node:readline';

export { parseArgs };

/** Prompt for a value without echoing it to the terminal. */
export function promptHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => {
      if (s.includes(question)) rl.output.write(s);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

/** True when a MongoDB URI points at this machine. */
export function isLocalMongo(uri) {
  try {
    const host = new URL(uri.replace(/^mongodb(\+srv)?:\/\//, 'http://')).hostname;
    return ['127.0.0.1', 'localhost', '::1', '[::1]'].includes(host);
  } catch {
    return false;
  }
}
