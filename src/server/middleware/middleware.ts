import { Express, json } from 'express';

import helmet from 'helmet';
import cors from 'cors';

import { KiteTypes } from '../..';
import apiKeyMiddleware from './apiKey';

export default function middleware(
  app: Express,
  apiKey: string,
  serverOptions: KiteTypes.Server.Options
) {
  app.use(json());

  apiKeyMiddleware(app, apiKey);

  if (serverOptions.middleware.helmet === true) {
    helmet();
  } else if (typeof serverOptions.middleware.helmet !== 'boolean') {
    helmet(serverOptions.middleware.helmet);
  }

  if (serverOptions.middleware.cors === true) {
    cors();
  } else if (typeof serverOptions.middleware.cors !== 'boolean') {
    cors(serverOptions.middleware.cors);
  }
}
