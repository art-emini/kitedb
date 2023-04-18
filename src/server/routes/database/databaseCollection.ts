import { Express } from 'express';

import Database from '../../../core/database';

export default function databaseCollectionRoute(app: Express, db: Database) {
  app.post('/api/database/collection', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.name || typeof req.body.name !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const success = await db.collection(req.body.name);

    if (success) {
      return res
        .status(201)
        .json({
          status: 201,
          message: 'Created collection.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(520)
        .json({
          status: 520,
          message: 'Failed to create collection.',
          value: null,
        })
        .end();
    }
  });
}
