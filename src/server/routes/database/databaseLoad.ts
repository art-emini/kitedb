import { Express } from 'express';

import Database from '../../../core/database';

export default function databaseLoadRoute(app: Express, db: Database) {
  app.post('/api/database/load', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    // load database
    await db.load();

    res
      .status(200)
      .json({ status: 200, message: 'Loaded DB.', value: null })
      .end();
  });
}
