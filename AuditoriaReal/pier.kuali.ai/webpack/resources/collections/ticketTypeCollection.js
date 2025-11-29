import API from "../api";
import MainCollection from "./mainCollection";
import TicketTypeModel from "../models/ticketTypeModel";

class TicketTypeCollection extends MainCollection {
  constructor() {
    super();
    /** @type {TicketTypeModel[]} */
    this.items = [];
  }

  _listApi(data) {
    return API.ticketTypes.list(data)
  }

  _getModel() {
    return TicketTypeModel;
  }
}

export default TicketTypeCollection;
