const crypto = require("crypto");

const JWT_ENV_KEYS = ["JWT_SECRET", "JWT_KEY", "JWT_TOKEN_SECRET", "TOKEN_SECRET"];
let cachedSecret = null;
let warnedFallback = false;

function firstNonEmptyEnv(keys) {
  for (const key of keys) {
    const value = process.env[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

function deriveFromMongoUri() {
  const uri = process.env.MONGO_URI;
  if (typeof uri !== "string" || !uri.trim()) return "";
  return crypto.createHash("sha256").update(`portfolio-jwt:${uri.trim()}`).digest("hex");
}

function getJwtSecret() {
  if (cachedSecret) return cachedSecret;

  const envSecret = firstNonEmptyEnv(JWT_ENV_KEYS);
  if (envSecret) {
    cachedSecret = envSecret;
    return cachedSecret;
  }

  const derivedSecret = deriveFromMongoUri();
  if (derivedSecret) {
    if (!warnedFallback) {
      warnedFallback = true;
      // eslint-disable-next-line no-console
      console.warn(
        "[auth] JWT secret env var not found; using MONGO_URI-derived fallback. Set JWT_SECRET in production.",
      );
    }
    cachedSecret = derivedSecret;
    return cachedSecret;
  }

  if (process.env.NODE_ENV !== "production") {
    cachedSecret = "dev-jwt-secret-change-in-production";
    return cachedSecret;
  }

  return "";
}

module.exports = { getJwtSecret };
