const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const createError = require("http-errors");
const User = require("../models/user.model");
const { getJwtSecret } = require("../config/jwt");
const { toResponse, toResponseArray } = require("../utils/formatResponse");

const SALT_ROUNDS = 10;

exports.signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return next(createError(400, "Email and password are required"));
    }
    const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select(
      "+password",
    );
    if (!user) {
      return next(createError(401, "Invalid email or password"));
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return next(createError(401, "Invalid email or password"));
    }
    const secret = getJwtSecret();
    if (!secret) {
      return next(createError(500, "Server configuration error"));
    }
    const token = jwt.sign({ sub: user._id.toString() }, secret, { expiresIn: "7d" });
    return res.json({
      success: true,
      message: "Signed in successfully.",
      data: {
        token,
        user: toResponse(user),
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.add = async (req, res, next) => {
  try {
    const { password, ...rest } = req.body;
    if (!password) {
      return next(createError(400, "Password is required"));
    }
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const doc = await User.create({ ...rest, password: hashed });
    return res.status(201).json({
      success: true,
      message: "User added successfully.",
      data: toResponse(doc),
    });
  } catch (err) {
    if (err.code === 11000) return next(createError(400, "Email already exists"));
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const docs = await User.find().sort({ created: 1 });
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
    const payload = { ...req.body };
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, SALT_ROUNDS);
    }
    const doc = await User.findByIdAndUpdate(req.params.id, payload, {
      new: true,
    });
    if (!doc) throw createError(404, "User not found");
    return res.json({
      success: true,
      message: "User updated successfully.",
      data: toResponse(doc),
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
