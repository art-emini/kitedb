import express, { Express } from 'express';

import { KiteTypes } from '..';
import Database from '../core/database';
import Debugger from '../core/misc/debugger';
import middleware from './middleware/middleware';
import router from './routes/router';

export default class Server {
  public readonly apiKey: string;
  public readonly port: number;

  public readonly app: Express;
  public readonly db: Database;

  constructor(
    public readonly options: KiteTypes.Server.Options,
    public readonly databaseOptions: KiteTypes.Database.Options
  ) {
    this.apiKey = this.options.apiKey;
    this.port = this.options.port;

    this.app = express();
    this.db = new Database(databaseOptions);

    middleware(this.app, this.options.apiKey, this.options);
    router(this.app, this.db);

    this.app.listen(this.port, () => {
      Debugger.log('Server', `Server listening on :${this.port}.`);
    });
  }
}
