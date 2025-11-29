class ChatMessageModel {
  constructor(node) {
    this.node = node || {};
  }

  get message() {
    return this.node.message;
  }

  get isBot() {
    return this.node.agent === "bot";
  }
}

export default ChatMessageModel;