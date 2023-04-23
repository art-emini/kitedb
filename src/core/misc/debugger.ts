import chalk from 'chalk';
import { KiteTypes } from '../..';

const Debugger = {
  log(
    options: KiteTypes.Database.Options,
    context: string,
    ...messages: unknown[]
  ) {
    if (!options.debugging?.logs) {
      return;
    }

    console.log(
      chalk.white.bold(`KiteDB.${context} || LOG: `),
      chalk.gray(...messages)
    );
  },

  warn(
    options: KiteTypes.Database.Options,
    context: string,
    ...messages: unknown[]
  ) {
    if (!options.debugging?.warnings) {
      return;
    }

    console.log(
      chalk.white.bgYellow.bold(`KiteDB.${context} || WARN: `),
      chalk.yellow(...messages)
    );
  },

  error(
    options: KiteTypes.Database.Options,
    context: string,
    ...messages: unknown[]
  ) {
    if (!options.debugging?.errors) {
      return;
    }

    console.log(
      chalk.white.bgRed.bold(`KiteDB.${context} || ERROR: `),
      chalk.red(...messages)
    );
  },

  fatal(context: string, ...messages: unknown[]) {
    console.log(
      chalk.whiteBright.bold.bgRedBright('* KITEDB FATAL *'),
      chalk.white.bgRed.bold.italic(
        `** KiteDB.${context} || FATAL: `,
        ...messages,
        ' **'
      )
    );
  },
};

export default Debugger;
