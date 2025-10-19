import ThesisService from "../models/ThesisService.js";

export const getTheses = async (req, res, next) => {
  try {
    const data = await ThesisService.find();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const createThesis = async (req, res, next) => {
  try {
    const thesis = await ThesisService.create({
      ...req.body,
      files: req.files?.map(f => f.path) || [],
      createdBy: req.user._id,
    });
    res.status(201).json(thesis);
  } catch (error) {
    next(error);
  }
};
