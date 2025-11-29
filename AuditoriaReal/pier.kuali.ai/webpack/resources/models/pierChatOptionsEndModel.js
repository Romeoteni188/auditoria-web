import API from '../api';

class pierChatOptionsEndModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get name() {
    return this.node.name;
  }

  get type() {
    return this.node.type;
  }

  get slug() {
    return this.node.slug;
  }
}

pierChatOptionsEndModel.fetch = async function() {
  const response = await API.pierApplications.endOptions()
  return response.data.map(item => new pierChatOptionsEndModel(item))
}

pierChatOptionsEndModel.create = async function(data) {
  const response = await API.pierApplications.sendOption(data)
  return response.data
}

export default pierChatOptionsEndModel
