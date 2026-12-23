// Stands in for the OpenAI API. The last message decides how it answers.
import { createServer } from "node:http";

const REPLY = { emotion: "happy", response: "Nice to hear!", confidence: 0.9, gesture: "nod" };

createServer(async (request, response) => {
  if (request.method === "GET") return response.end("ok");

  let body = "";
  for await (const chunk of request) body += chunk;
  const { messages } = JSON.parse(body);
  const last = messages.at(-1).content;

  if (last === "make it fail") {
    response.writeHead(400, { "Content-Type": "application/json" });
    return response.end(JSON.stringify({ error: { message: "refused" } }));
  }
  let content = JSON.stringify(REPLY);
  if (last === "make it malformed") content = "I am sorry, I cannot do that";
  if (last === "count messages") content = JSON.stringify({ ...REPLY, response: String(messages.length) });

  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }));
}).listen(Number(process.argv[2]));
