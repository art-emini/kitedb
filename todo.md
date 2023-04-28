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

- [x] Safety Dump & Backup System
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
  - [x] Add restore method which restores the backup onto the database

---------

- [x] Improve searching
  - [x] findExact Search - by its exact key
  - [x] findFaceted Search - by any props on item
  - [x] findSatisfies - by function boolean
  - [x] findKeywords Search - by any key that includes keywords
  - [x] findPattern Search - by regex or a pattern

---------

- [x] Smart Caching System
  - [x] For each read, first check if it is in the cache, if not make a read call
  - [x] For each addition of data, add its key, value, and expires to the cache
  - [x] Add a checker which checks if the expires date is met or passed

---------

- [ ] Improve security
  - [ ] User Authorization
    - [ ] Add built-in support for user authentication
    - [ ] Role based access control based on user roles
      - [ ] Roles define what collections & documents can be accessed thru that role
  - [x] Make all items extend a SchemaItem interface
    - [x] Add config to toggle adding this properties to data or not as it could increase the size of the data
    - [x] Add __immutable to disable changes or deletions of some data
    - [x] Add __addedDate to see when data was first added
    - [x] Add __modifiedDate to see when data was last modified

---------

- [ ] Improve Safety
  - [ ] Improve Debugger
    - [ ] Add DebuggerTrace which is dumped on a fatal error to see what caused the fatal error

---------

- [x] Add Analytics
  - [x] Resources being used
  - [x] Root Size
  - [x] etc
