const express = require("express");
const {
  clearSessionCookie,
  createSessionToken,
  isAdminConfigured,
  requireAdmin,
  setSessionCookie,
  verifyAdminCredentials,
} = require("../middleware/adminAuth");

const adminRouter = express.Router();

adminRouter.post("/login", (req, res) => {
  if (!isAdminConfigured()) {
    return res.status(503).send({ message: "Configure ADMIN_EMAIL, ADMIN_PASSWORD et ADMIN_SESSION_SECRET dans .env." });
  }

  const { email, password } = req.body || {};
  if (!verifyAdminCredentials(email, password)) {
    return res.status(401).send({ message: "Email ou mot de passe incorrect." });
  }

  setSessionCookie(res, createSessionToken(process.env.ADMIN_EMAIL));
  return res.send({ authenticated: true, role: "admin" });
});

adminRouter.get("/session", requireAdmin, (req, res) => {
  res.send({ authenticated: true, role: "admin" });
});

adminRouter.post("/logout", (req, res) => {
  clearSessionCookie(res);
  res.send({ authenticated: false });
});

module.exports = adminRouter;
