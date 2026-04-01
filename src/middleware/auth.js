const jwt = require("jsonwebtoken");
const createError = require("http-errors");
const { getJwtSecret } = require("../config/jwt");

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(createError(401, "Authentication required"));
  }
  const token = authHeader.slice(7);
  const secret = getJwtSecret();
  if (!secret) {
    return next(createError(500, "Server configuration error"));
  }
  try {
    const decoded = jwt.verify(token, secret);
    req.userId = decoded.sub;
    next();
  } catch (err) {
    if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
      return next(createError(401, "Invalid or expired token"));
    }
    next(err);
  }
}

module.exports = { requireAuth };
