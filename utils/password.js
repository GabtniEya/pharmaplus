const crypto = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(crypto.scrypt);
const KEY_LENGTH = 64;

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = await scrypt(password, salt, KEY_LENGTH);
  return `${salt}:${derivedKey.toString("hex")}`;
}

async function verifyPassword(password, storedHash) {
  const [salt, hash, extra] = (storedHash || "").split(":");
  if (!salt || !hash || extra) return false;

  const expectedKey = Buffer.from(hash, "hex");
  if (expectedKey.length !== KEY_LENGTH) return false;
  const actualKey = await scrypt(password, salt, KEY_LENGTH);
  return crypto.timingSafeEqual(expectedKey, actualKey);
}

module.exports = { hashPassword, verifyPassword };
