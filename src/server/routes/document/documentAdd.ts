import { Express } from 'express';

import Database from '../../../core/database';

export default function documentAddRoute(app: Express, db: Database) {
  app.post('/api/document/add', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (req.body.value === undefined || req.body.value === null) {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (!req.body.key || typeof req.body.key !== 'string') {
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
        message: 'Failed to add to unknown document from unknown collection.',
        value: null,
      });
    }

    // get document
    const document = await collection.getDocument(req.body.documentName);
    if (!document) {
      return res.status(404).json({
        status: 404,
        message: 'Failed to add to unknown document from collection.',
        value: null,
      });
    }

    // add to document
    const success = await document.add(req.body.key, req.body.value);

    if (success) {
      res
        .status(204)
        .json({ status: 204, message: 'Added to document.', value: success })
        .end();
    } else {
      return res
        .status(520)
        .json({
          status: 520,
          message: 'Failed to create document.',
          value: null,
        })
        .end();
    }
  });
}
