const express = require("express");
const Contact = require("../models/contact");
const contactRouter = express.Router();

contactRouter.post("/", async (req, res) => {
  try {
    const contact = await new Contact(req.body).save();
    res.status(201).send({ contact, msg: "message is sent" });
  } catch (error) {
    res.status(400).send({ msg: "message could not be sent", error: error.message });
  }
});

contactRouter.get("/", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.send({ messages });
  } catch (error) {
    res.status(500).send({ msg: "messages could not be loaded" });
  }
});

module.exports = contactRouter;
