import validator from 'validator';
import Message from '../models/Message.js';

export const createMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !validator.isEmail(email || '') || !subject || !message) {
    return res.status(400).json({ message: 'Please provide a valid contact message' });
  }
  await Message.create({ name, email, subject, message });
  res.status(201).json({ message: 'Message sent successfully' });
};

export const listMessages = async (_req, res) => res.json(await Message.find().sort({ createdAt: -1 }));
export const markMessageRead = async (req, res) =>
  res.json(await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true }));
export const deleteMessage = async (req, res) => {
  await Message.findByIdAndDelete(req.params.id);
  res.json({ message: 'Message deleted' });
};
