import API from "../api";
import MainCollection from "./mainCollection";
import MediaTestModel from '../models/mediaTestModel';

class PublicMediaTestCollection extends MainCollection {
  constructor() {
    super();
    /** @type {MediaTestModel[]} */
    this.items = [];
  }

  _listApi(data) {
    return API.publicMediaTests.list(data)
  }

  _getModel() {
    return MediaTestModel;
  }
}

export default PublicMediaTestCollection;
