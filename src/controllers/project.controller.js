const createError = require("http-errors");
const Project = require("../models/project.model");
const { toResponse, toResponseArray } = require("../utils/formatResponse");

exports.add = async (req, res, next) => {
  try {
    const doc = await Project.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Project added successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const docs = await Project.find().sort({ createdAt: 1 });
    return res.json({
      success: true,
      message: "Projects list retrieved successfully.",
      data: toResponseArray(docs),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const doc = await Project.findById(req.params.id);
    if (!doc) throw createError(404, "Project not found");
    return res.json({
      success: true,
      message: "Project retrieved successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const doc = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!doc) throw createError(404, "Project not found");
    return res.json({
      success: true,
      message: "Project updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const doc = await Project.findByIdAndDelete(req.params.id);
    if (!doc) throw createError(404, "Project not found");
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
