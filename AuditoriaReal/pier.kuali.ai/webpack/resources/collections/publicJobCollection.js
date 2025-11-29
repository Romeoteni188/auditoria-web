import API from "@/api";
import PublicJobModel from "@/models/publicJobModel";

class PublicJobCollection {
  constructor() {
    this.total = 0;
    /** @type {PublicJobModel[]} */
    this.items = [];
    this.dataList = [];
  }

  _listApi(data) {
    return API.publicJobs.list(data)
  }

  async list(data) {
    let response;
    response = await this._listApi(data);
    this.responseData = response;

    this.dataList = response.data.data;
    this.items = response.data.data.map(data => new PublicJobModel(data))
    this.total = response.data.total;
  }
}

export default PublicJobCollection;
