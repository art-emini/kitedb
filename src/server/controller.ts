import axios from 'axios';

import { KiteTypes } from '..';

import Collection from '../core/collection';
import Document from '../core/document';

export default class Controller {
  constructor(private readonly apiKey: string, public url: string) {
    // remove trailing
    if (this.url.slice(-1) === '/') {
      this.url = this.url.replace('/', '');
    }
  }

  public readonly database = {
    collection: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<Collection>> => {
      return await (
        await axios.post(`${this.url}/api/database/collection`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    getCollection: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<Collection | null>> => {
      return await (
        await axios.post(`${this.url}/api/database/getCollection`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    getCollectionIndex: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<number | null>> => {
      return await (
        await axios.post(`${this.url}/api/database/getCollectionIndex`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    load: async (): Promise<KiteTypes.Controller.APIReturn<null>> => {
      return await (
        await axios.post(`${this.url}/api/database/load`, {
          apiKey: this.apiKey,
        })
      ).data;
    },
    removeCollection: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<boolean>> => {
      return await (
        await axios.post(`${this.url}/api/database/removeCollection`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    removeCollections: async (
      names: string[]
    ): Promise<KiteTypes.Controller.APIReturn<boolean[]>> => {
      return await (
        await axios.post(`${this.url}/api/database/removeCollections`, {
          apiKey: this.apiKey,
          names,
        })
      ).data;
    },
  };

  public readonly collection = {
    document: async <t>(
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Document<t>>> => {
      return await (
        await axios.post(`${this.url}/api/collection/document`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    getDocument: async <t>(
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Document<t>>> => {
      return await (
        await axios.post(`${this.url}/api/collection/getDocument`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    getDocumentIndex: async (
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<number | null>> => {
      return await (
        await axios.post(`${this.url}/api/collection/getDocumentIndex`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    load: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<null>> => {
      return await (
        await axios.post(`${this.url}/api/collection/load`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    removeDocument: async (
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<boolean>> => {
      return await (
        await axios.post(`${this.url}/api/collection/removeDocument`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    removeDocuments: async (
      name: string[],
      documentNames: string[]
    ): Promise<KiteTypes.Controller.APIReturn<boolean[]>> => {
      return await (
        await axios.post(`${this.url}/api/collection/removeDocuments`, {
          apiKey: this.apiKey,
          name,
          documentNames,
        })
      ).data;
    },
  };
}
