import GroupSession from "../models/GroupSession.js";

export const getSessions = async (req, res, next) => {
  try {
    const sessions = await GroupSession.find();
    res.json(sessions);
  } catch (error) {
    next(error);
  }
};

export const createSession = async (req, res, next) => {
  try {
    const session = await GroupSession.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
};
