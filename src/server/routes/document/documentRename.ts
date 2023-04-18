import { Express } from 'express';

import Database from '../../../core/database';

export default function documentRenameRoute(app: Express, db: Database) {
  app.post('/api/document/rename', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (req.body.newKey === undefined || req.body.newKey === null) {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (!req.body.oldKey || typeof req.body.oldKey !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (
      !req.body.collectionName ||
      typeof req.body.collectionName !== 'string'
    ) {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (!req.body.documentName || typeof req.body.documentName !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    // get collection
    const collection = await db.getCollection(req.body.collectionName);
    if (!collection) {
      return res.status(404).json({
        status: 404,
        message:
          'Failed to rename item in unknown document from unknown collection.',
        value: null,
      });
    }

    // get document
    const document = await collection.getDocument(req.body.documentName);
    if (!document) {
      return res.status(404).json({
        status: 404,
        message: 'Failed to rename item in unknown document from collection.',
        value: null,
      });
    }

    // rename item in document
    const success = await document.rename(req.body.oldKey, req.body.newKey);

    if (success) {
      res
        .status(204)
        .json({
          status: 204,
          message: 'Renamed item in document.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(520)
        .json({
          status: 520,
          message: 'Failed to rename item in document.',
          value: null,
        })
        .end();
    }
  });
}
