import { Express } from 'express';

import Database from '../../../core/database';
import Collection from '../../../core/collection';

export default function collectionRemoveDocumentsRoute(
  app: Express,
  db: Database
) {
  app.post('/api/collection/removeDocuments', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.name || typeof req.body.name !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (!req.body.documentNames || !Array.isArray(req.body.documentNames)) {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const collection = (await db.getCollection(
      req.body.name as string
    )) as Collection | null;

    if (!collection) {
      return res
        .status(404)
        .json({
          status: 404,
          message: 'Failed to remove documents from unknown collection.',
          value: null,
        })
        .end();
    }

    const success = await collection.removeDocuments(req.body.documentNames);

    if (!success.includes(false)) {
      return res
        .status(204)
        .json({
          status: 204,
          message: 'Documents removed successfully.',
          value: success,
        })
        .end();
    } else if (success.includes(true)) {
      return res
        .status(204)
        .json({
          status: 204,
          message: 'Some documents removed successfully.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(404)
        .json({
          status: 404,
          message: 'Failed to remove any documents.',
          value: success,
        })
        .end();
    }
  });
}
