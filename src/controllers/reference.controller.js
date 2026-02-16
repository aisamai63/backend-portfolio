const createError = require("http-errors");
const Reference = require("../models/reference.model");
const { toResponse, toResponseArray } = require("../utils/formatResponse");

exports.add = async (req, res, next) => {
  try {
    const doc = await Reference.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Reference added successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const docs = await Reference.find().sort({ createdAt: 1 });
    return res.json({
      success: true,
      message: "References list retrieved successfully.",
      data: toResponseArray(docs),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const doc = await Reference.findById(req.params.id);
    if (!doc) throw createError(404, "Reference not found");
    return res.json({
      success: true,
      message: "Reference retrieved successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const doc = await Reference.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!doc) throw createError(404, "Reference not found");
    return res.json({
      success: true,
      message: "Reference updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const doc = await Reference.findByIdAndDelete(req.params.id);
    if (!doc) throw createError(404, "Reference not found");
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
