import { Express } from 'express';

import Database from '../../../core/database';

export default function databaseRemoveCollectionRoute(
  app: Express,
  db: Database
) {
  app.post('/api/database/removeCollection', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.name || typeof req.body.name !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const success = await db.removeCollection(req.body.name);

    if (success) {
      return res
        .status(204)
        .json({
          status: 204,
          message: 'Collection removed successfully.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(404)
        .json({
          status: 404,
          message: 'Failed to remove collection.',
          value: success,
        })
        .end();
    }
  });
}
