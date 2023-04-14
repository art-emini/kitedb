# TODO

## Core

- [x] Debugger
- [x] Stress Tests
- [x] Make sure config is working
- [ ] Readme
- [ ] Docs
- [x] Add Database Methods
  - [x] getCollection
  - [x] getCollectionIndex
  - [x] removeCollection
  - [x] removeCollections
- [x] Add Collection Methods
  - [x] getDocumentIndex  
  - [x] removeDocument
  - [x] removeDocuments
- [x] Add Document Methods
  - [x] modify
  - [x] modifyMany
  - [x] rename
  - [x] each
- [ ] Express Server for easy scaling
  - [x] Secure
    - [x] Secret API KEY required for routes
  - [ ] Router
    - [ ] Async
    - [ ] Routes for *all* methods
      - [x] Database Routes
      - [x] Collection Routes
      - [ ] Document Routes
      - [ ] Shard Routes
    - [ ] Req Body validity
  - [ ] Middleware
    - [x] Helmet
    - [x] CORS
    - [ ] Morgan
  - [x] Options
    - [x] Configure Middleware & Router
  - [ ] Debugging
    - [ ] Morgan Middleware
- [ ] Controller
  - [x] API KEY
  - [ ] Talks to the KiteDB.Server
    - [ ] Has all routes easily accessible
      - [x] Database Routes
      - [x] Collection Routes
      - [ ] Document Routes
      - [ ] Shard Routes
    - [x] Use of Axios

## Extra

- [ ] Safety Dump & Backups
