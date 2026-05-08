const crypto = require("crypto");

function encryptMessage(message) {
  return crypto.createHash("sha256").update(message).digest("hex");
}

module.exports = encryptMessage;