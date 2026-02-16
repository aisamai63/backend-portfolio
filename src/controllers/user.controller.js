const createError = require("http-errors");
const User = require("../models/user.model");
const { toResponse, toResponseArray } = require("../utils/formatResponse");

exports.add = async (req, res, next) => {
  try {
    const doc = await User.create(req.body);
    return res.status(201).json({
      success: true,
      message: "User added successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    // handle duplicate email
    if (err.code === 11000)
      return next(createError(400, "Email already exists"));
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const docs = await User.find().sort({ createdAt: 1 });
    return res.json({
      success: true,
      message: "Users list retrieved successfully.",
      data: toResponseArray(docs),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const doc = await User.findById(req.params.id);
    if (!doc) throw createError(404, "User not found");
    return res.json({
      success: true,
      message: "User retrieved successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const doc = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!doc) throw createError(404, "User not found");
    return res.json({
      success: true,
      message: "User updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const doc = await User.findByIdAndDelete(req.params.id);
    if (!doc) throw createError(404, "User not found");
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
