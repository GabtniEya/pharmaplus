const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, "..", ".env");
const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
const index = lines.findIndex((line) => line.startsWith("MONGODB_URI="));

if (index === -1) throw new Error("MONGODB_URI missing");

let uri = lines[index].slice("MONGODB_URI=".length).trim();
uri = uri.replace(/^["']+|["']+$/g, "");

const hostnameIndex = uri.indexOf(".mongodb.net");
if (hostnameIndex === -1) throw new Error("MongoDB Atlas hostname not found");

const hostname = uri.slice(0, hostnameIndex + ".mongodb.net".length);
const queryIndex = uri.indexOf("?");
const query = queryIndex >= 0
  ? uri.slice(queryIndex)
  : "?retryWrites=true&w=majority";

lines[index] = `MONGODB_URI=${hostname}/pharmaplus${query}`;
fs.writeFileSync(envPath, lines.join("\n"));
console.log("Atlas URI configured for the pharmaplus database");
