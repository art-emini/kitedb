# TODO

## Core

- [ ] Readme
- [ ] Docs

---------

- [x] Improve security
  - [x] Make all items extend a SchemaItem interface
    - [x] Add config to toggle adding this properties to data or not as it could increase the size of the data
    - [x] Add __immutable to disable changes or deletions of some data
    - [x] Add __addedDate to see when data was first added
    - [x] Add __modifiedDate to see when data was last modified

---------

- [x] Improve Safety
  - [x] Improve Debugger
    - [x] Add DebuggerTrace which is dumped on a fatal error to see what caused the fatal error
