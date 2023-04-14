import { Express } from 'express';

import Database from '../../../core/database';

export default function databaseGetCollectionIndexRoute(
  app: Express,
  db: Database
) {
  app.post('/api/database/getCollectionIndex', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.name || typeof req.body.name !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const success = await db.getCollectionIndex(req.body.name);

    if (success) {
      return res
        .status(200)
        .json({
          status: 200,
          message: 'Retrieved Collection index.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(404)
        .json({
          status: 404,
          message: 'Failed to retrieve collection index.',
          value: null,
        })
        .end();
    }
  });
}
