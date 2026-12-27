// A pretend mail server for the tests: takes messages on 4325, shows them on http 4326. Refuses a message that contains REFUSE.
import { createServer } from "node:http";
import { createServer as listen } from "node:net";
const mails = [];
listen(socket => {
  let data = false, text = "";
  socket.setEncoding("utf8"); socket.write("220 test\r\n"); socket.on("error", () => {});
  socket.on("data", chunk => {
    text += chunk;
    for (;;) {
      if (data) {
        const end = text.indexOf("\r\n.\r\n"); if (end < 0) return;
        const mail = text.slice(0, end); text = text.slice(end + 5); data = false;
        if (mail.includes("REFUSE")) socket.write("550 refused\r\n"); else { mails.push(mail); socket.write("250 ok\r\n"); }
      } else {
        const end = text.indexOf("\r\n"); if (end < 0) return;
        const command = text.slice(0, end).toUpperCase(); text = text.slice(end + 2);
        if (command === "DATA") { data = true; socket.write("354 go\r\n"); } else if (command === "QUIT") socket.end("221 bye\r\n"); else socket.write("250 ok\r\n");
      }
    }
  });
}).listen(4325, "127.0.0.1");
createServer((_, response) => { response.setHeader("Content-Type", "application/json"); response.end(JSON.stringify(mails)); }).listen(4326, "127.0.0.1");
