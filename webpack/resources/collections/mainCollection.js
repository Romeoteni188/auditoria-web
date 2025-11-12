import UTILS from "../utils";

class MainCollection {
  constructor() {
    this.total = 0;
    this.items = [];
    this.dataList = [];
  }

  _listApi(data) {
    console.warn('Need to implements `_listApi`')
  }

  _getModel() {
    console.warn('Need to implements `_getModel`')
  }

  async list(data) {
    let response;
    response = await this._listApi(data);
    this.responseData = response;

    this.dataList = response?.data.data;
    const Model = this._getModel();
    this.items = response?.data.data.map(data => new Model(data))
    this.total = response?.data.total;
  }

  async getAll(data) {
    const _data = UTILS.obj.clone(data || {});
    _data.page = 1;
    await this._getAll(_data);
  }

  async _getAll(data, list) {
    let response;
    data = data || {};
    data.perpage = 200;
    list = list || [];
    data.page = data.page || 1;

    response = await this._listApi(data);
    const hasNext = !!response?.data.next_page_url;
    list = list.concat(response?.data.data);

    if (hasNext) {
      data.page = data.page + 1;
      return this._getAll(data, list);
    }

    this.dataList = list;
    const Model = this._getModel();
    this.items = list.map(data => new Model(data))
    this.total = list.length;
  }
}

export default MainCollection;
