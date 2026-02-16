const createError = require("http-errors");
const Service = require("../models/service.model");
const { toResponse, toResponseArray } = require("../utils/formatResponse");

exports.add = async (req, res, next) => {
  try {
    const doc = await Service.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Service added successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const docs = await Service.find().sort({ createdAt: 1 });
    return res.json({
      success: true,
      message: "Services list retrieved successfully.",
      data: toResponseArray(docs),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const doc = await Service.findById(req.params.id);
    if (!doc) throw createError(404, "Service not found");
    return res.json({
      success: true,
      message: "Service retrieved successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const doc = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!doc) throw createError(404, "Service not found");
    return res.json({
      success: true,
      message: "Service updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const doc = await Service.findByIdAndDelete(req.params.id);
    if (!doc) throw createError(404, "Service not found");
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
