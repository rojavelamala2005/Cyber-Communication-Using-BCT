const Blockchain = require("./blockchain");
const Block = require("./block");
const encryptMessage = require("./message");
const CentralizedSystem = require("./centralized");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const centralized = new CentralizedSystem();
const cyberChain = new Blockchain();

console.log("\n===============================");
console.log(" CYBER COMMUNICATION SYSTEM ");
console.log("===============================\n");

rl.question("Enter Sender Name: ", (sender) => {

  rl.question("Enter Receiver Name: ", (receiver) => {

    rl.question("Enter Message: ", (message) => {

      console.log("\n===============================");
      console.log(" CENTRALIZED COMMUNICATION ");
      console.log("===============================");

      centralized.sendMessage(sender, receiver, message);

      console.log("\n📩 Messages Before Tampering:");
      console.log(centralized.showMessages());

      centralized.tamperMessage(0, "HACKED MESSAGE");

      console.log("\n⚠️ Messages After Tampering:");
      console.log(centralized.showMessages());

      console.log("\n===============================");
      console.log(" BLOCKCHAIN COMMUNICATION ");
      console.log("===============================");

      const encryptedMsg = encryptMessage(message);

      cyberChain.addBlock(
        new Block(1, new Date().toISOString(), {
          sender: sender,
          receiver: receiver,
          message: encryptedMsg,
        })
      );

      console.log("\n🔗 Blockchain Data:");
      console.log(JSON.stringify(cyberChain.chain, null, 2));

      /* BEFORE TAMPERING */
      console.log("\n🔍 Blockchain Status BEFORE Tampering:");
      console.log("Is Blockchain Secure?", cyberChain.isChainValid());

      /* TAMPERING */
      console.log("\n⚠️ Attempting Blockchain Tampering...");
      cyberChain.chain[1].data.message = "HACKED MESSAGE";

      /* AFTER TAMPERING */
      console.log("\n🔍 Blockchain Status AFTER Tampering:");
      console.log("Is Blockchain Secure?", cyberChain.isChainValid());

      rl.close();
    });

  });

});