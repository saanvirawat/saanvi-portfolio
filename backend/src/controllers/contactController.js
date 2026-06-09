import validator from "validator";
import ContactMessage from "../models/ContactMessage.js";

export const createContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400);
      throw new Error("All fields are required");
    }

    if (!validator.isEmail(email)) {
      res.status(400);
      throw new Error("Please provide a valid email address");
    }

    const cleanPayload = {
      name: validator.escape(String(name).trim()),
      email: String(email).trim().toLowerCase(),
      subject: validator.escape(String(subject).trim()),
      message: validator.escape(String(message).trim()),
    };

    if (ContactMessage.db.readyState !== 1) {
      return res.status(202).json({
        message: "Message received in no-database mode. Add MongoDB to store submissions.",
      });
    }

    await ContactMessage.create(cleanPayload);
    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    next(error);
  }
};
