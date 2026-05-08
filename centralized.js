class CentralizedSystem {
  constructor() {
    this.messages = [];
  }

  sendMessage(sender, receiver, message) {
    this.messages.push({
      sender,
      receiver,
      message,
    });
  }

  tamperMessage(index, newMessage) {
    if (this.messages[index]) {
      this.messages[index].message = newMessage;
    }
  }

  showMessages() {
    return this.messages;
  }
}

module.exports = CentralizedSystem;