# TODO

## Core

- [ ] Readme
- [ ] Docs

---------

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

---------

- [ ] Safety Dump & Backup System
  - [x] Add an onerror listener in the constructor of a KiteDB Database
    - [x] When triggered, dump data into a passed backup directory in config
  - [x] Add config
    - [x] backup config
      - [x] directory
      - [x] autoBackupInterval
      - [x] maxBackups
      - [x] dump
  - [x] Add backup method to database which clones the entire database into another directory
    - [x] Add maxBackups
  - [ ] Add restoreBackup method which restores the backup onto the database
  - [ ] Incremental Backups
    - [ ] Backup shard by shard over a time period

---------

- [ ] Improve searching
  - [ ] Add support for sorting like date, relevance, or custom sorter
- [ ] Smart Caching System
  - [ ] For each read, first check if it is in the cache, if not make a read call
  - [ ] For each access of data, add its key, value, and expires to the cache
  - [ ] Add a checker which checks if the expires date is met or passed
- [ ] Improve security
  - [ ] User Authorization
    - [ ] Add built-in support for user authentication
    - [ ] Role based access control based on user roles
      - [ ] Roles define what collections & documents can be accessed thru that role
  - [ ] Input Validation
