# TODO

## Core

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
  - [x] modifyAndRename
- [x] Debugger

- [ ] Safety Dump & Backup System
  - [ ] Add an onerror listener in the constructor of a KiteDB Database
    - [ ] When triggered, dump data into a passed dumpDir in config
  - [ ] Add config
    - [ ] backup config
      - [ ] directory
      - [ ] autoBackupInterval
    - [ ] dump config
      - [ ] directory
  - [x] Add backup method to database which clones the entire database into another directory
    - [x] Add maxBackups
  - [ ] Add restoreBackup method which restores the backup onto the database
