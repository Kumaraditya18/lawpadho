import Counselling from "../models/Counselling.js";

export const getCounsellings = async (req, res, next) => {
  try {
    const data = await Counselling.find().populate("user", "name email");
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const createCounselling = async (req, res, next) => {
  try {
    const counselling = await Counselling.create({
      user: req.user._id,
      topic: req.body.topic,
      description: req.body.description,
    });
    res.status(201).json(counselling);
  } catch (error) {
    next(error);
  }
};
