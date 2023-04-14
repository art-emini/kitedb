import { Express } from 'express';

import Database from '../../../core/database';

export default function databaseGetCollectionRoute(app: Express, db: Database) {
  app.post('/api/database/getCollection', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.name || typeof req.body.name !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const success = await db.getCollection(req.body.name);

    if (success) {
      return res
        .status(200)
        .json({
          status: 200,
          message: 'Retrieved Collection.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(404)
        .json({
          status: 404,
          message: 'Failed to retrieve collection.',
          value: null,
        })
        .end();
    }
  });
}
