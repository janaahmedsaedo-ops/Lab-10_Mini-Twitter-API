const mongoose = require("mongoose");

// Application-level middleware: runs for EVERY request (Lab 9: "Basic Middleware structure")
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // IMPORTANT: pass control to the next middleware / route
};

// Used by the routers: stops the request (res.send) if the :id is not a valid MongoDB ObjectId
const validateObjectId = (paramName) => (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params[paramName])) {
    return res.status(400).json({ error: `Invalid ${paramName}` });
  }
  next();
};

module.exports = { logger, validateObjectId };
