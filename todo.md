# TODO

- [x] Create new Indexer class
  - [x] .index is an object
    - [x] .index[indexKey], indexKey is a custom key that links to a key-value pair
- [x] Add new Writer methods
  - [x] Add hiddenProps method to get hiddenProps by key
- [x] Add new CacheManager methods
  - [x] Add modifyProp to modify a single prop easily
- [ ] Add new Document methods
  - [x] Add modifyProp to modify a single property easily
  - [x] Add modifyProps to modify a properties easily
  - [ ] Add searchCount which uses a satisfier and counts the results
  - [ ] Add searchSort which sorts data based on a satisfier
  - [x] Add hiddenProps which gets hiddenProps by key, uses direct access to Writer
  - [x] Add use of new Indexer
    - [x] Add searchIndex which uses an indexKey to find a key-value pair in the Indexer
    - [x] Add addIndex which adds a key-value pair to the Indexer.index
    - [x] Add removeIndex which removes a key-value pair from the Indexer.index
- [ ] Add new Collection methods
  - [ ] Add move Document to move a Document to a different Collection

- [ ] Debugger
  - [ ] Make sure all methods include some debugging

- [ ] Update docs
- [ ] Update readme
