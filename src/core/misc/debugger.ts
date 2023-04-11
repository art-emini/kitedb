import chalk from 'chalk';

const Debugger = {
  log(context: string, ...messages: unknown[]) {
    console.log(
      chalk.white.bold(`KiteDB.${context} || LOG: `),
      chalk.gray(...messages)
    );
  },

  warn(context: string, ...messages: unknown[]) {
    console.log(
      chalk.white.bgYellow.bold(`KiteDB.${context} || WARN: `),
      chalk.yellow(...messages)
    );
  },

  error(context: string, ...messages: unknown[]) {
    console.log(
      chalk.white.bgRed.bold(`KiteDB.${context} || ERROR: `),
      chalk.red(...messages)
    );
  },
};

export default Debugger;
