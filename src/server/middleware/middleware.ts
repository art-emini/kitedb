import { Express, json } from 'express';

import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

import { KiteTypes } from '../..';
import apiKeyMiddleware from './apiKey';

export default function middleware(
  app: Express,
  apiKey: string,
  serverOptions: KiteTypes.Server.Options
) {
  if (serverOptions.middleware.json?.limit) {
    app.use(json({ limit: serverOptions.middleware.json.limit }));
  } else {
    app.use(json());
  }

  apiKeyMiddleware(app, apiKey);

  if (serverOptions.middleware.helmet === true) {
    app.use(helmet());
  } else if (typeof serverOptions.middleware.helmet !== 'boolean') {
    app.use(helmet(serverOptions.middleware.helmet));
  }

  if (serverOptions.middleware.cors === true) {
    app.use(cors());
  } else if (typeof serverOptions.middleware.cors !== 'boolean') {
    app.use(cors(serverOptions.middleware.cors));
  }

  if (serverOptions.middleware.morgan === true) {
    app.use(morgan('dev'));
  } else if (typeof serverOptions.middleware.morgan === 'string') {
    app.use(morgan(serverOptions.middleware.morgan));
  }
}
