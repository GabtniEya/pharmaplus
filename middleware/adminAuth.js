const crypto = require("node:crypto");

const COOKIE_NAME = "pharmaplus_admin";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

function isAdminConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
    process.env.ADMIN_PASSWORD &&
    process.env.ADMIN_SESSION_SECRET &&
    process.env.ADMIN_SESSION_SECRET.length >= 32
  );
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length &&
    crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function verifyAdminCredentials(email, password) {
  if (!isAdminConfigured() || typeof email !== "string" || typeof password !== "string") {
    return false;
  }

  return safeEqual(email.trim().toLowerCase(), process.env.ADMIN_EMAIL.trim().toLowerCase()) &&
    safeEqual(password, process.env.ADMIN_PASSWORD);
}

function createSessionToken(email) {
  const payload = Buffer.from(JSON.stringify({
    email,
    expiresAt: Date.now() + SESSION_DURATION_SECONDS * 1000,
  })).toString("base64url");
  const signature = crypto
    .createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

function getSessionEmail(token) {
  if (!isAdminConfigured() || typeof token !== "string") return null;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return null;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  if (!safeEqual(signature, expectedSignature)) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (
      typeof session.email !== "string" ||
      session.email !== process.env.ADMIN_EMAIL ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= Date.now()
    ) {
      return null;
    }
    return session.email;
  } catch {
    return null;
  }
}

function readCookie(req, name) {
  const cookies = (req.headers.cookie || "").split(";");
  const cookie = cookies.find((item) => item.trim().startsWith(`${name}=`));
  return cookie ? cookie.trim().slice(name.length + 1) : null;
}

function setSessionCookie(res, token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${SESSION_DURATION_SECONDS}${secure}`
  );
}

function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0${secure}`
  );
}

function requireAdmin(req, res, next) {
  if (!isAdminConfigured()) {
    return res.status(503).send({ message: "L’authentification administrateur n’est pas configurée dans .env." });
  }

  const email = getSessionEmail(readCookie(req, COOKIE_NAME));
  if (!email) {
    return res.status(401).send({ message: "Admin authentication required." });
  }

  req.adminEmail = email;
  next();
}

module.exports = {
  clearSessionCookie,
  createSessionToken,
  isAdminConfigured,
  requireAdmin,
  setSessionCookie,
  verifyAdminCredentials,
};
