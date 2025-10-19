import Paper from "../models/Paper.js";

export const getPapers = async (req, res, next) => {
  try {
    const papers = await Paper.find();
    res.json(papers);
  } catch (error) {
    next(error);
  }
};

export const uploadPaper = async (req, res, next) => {
  try {
    const paper = await Paper.create({
      title: req.body.title,
      fileUrl: req.file.path,
      uploadedBy: req.user._id,
    });
    res.status(201).json(paper);
  } catch (error) {
    next(error);
  }
};
