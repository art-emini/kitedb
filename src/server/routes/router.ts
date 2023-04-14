import { Express } from 'express';

import Database from '../../core/database';
import collectionDocumentRoute from './collection/collectionDocument';
import collectionGetDocumentRoute from './collection/collectionGetDocument';
import collectionGetDocumentIndexRoute from './collection/collectionGetDocumentIndex';
import collectionLoadRoute from './collection/collectionLoad';
import collectionRemoveDocumentRoute from './collection/collectionRemoveDocument';
import collectionRemoveDocumentsRoute from './collection/collectionRemoveDocuments';

// routes
// database routes
import databaseCollectionRoute from './database/databaseCollection';
import databaseGetCollectionRoute from './database/databaseGetCollection';
import databaseGetCollectionIndexRoute from './database/databaseGetCollectionIndex';
import databaseLoadRoute from './database/databaseLoad';
import databaseRemoveCollectionRoute from './database/databaseRemoveCollection';
import databaseRemoveCollectionsRoute from './database/databaseRemoveCollections';
// collection routes

export default function router(app: Express, db: Database) {
  // database routes
  databaseCollectionRoute(app, db);
  databaseGetCollectionRoute(app, db);
  databaseGetCollectionIndexRoute(app, db);
  databaseLoadRoute(app, db);
  databaseRemoveCollectionRoute(app, db);
  databaseRemoveCollectionsRoute(app, db);

  // collection routes
  collectionDocumentRoute(app, db);
  collectionGetDocumentRoute(app, db);
  collectionGetDocumentIndexRoute(app, db);
  collectionLoadRoute(app, db);
  collectionRemoveDocumentRoute(app, db);
  collectionRemoveDocumentsRoute(app, db);

  // document routes
}
