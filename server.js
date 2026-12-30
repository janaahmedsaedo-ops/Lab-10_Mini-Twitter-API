const mongoose = require("mongoose");
const app = require("./app");

// Configuration comes from environment variables, never hard-coded
const port = process.env.PORT || 5000;
const uri = process.env.MONGO_URI;

async function start() {
  if (!uri) {
    console.error("MONGO_URI is not set");
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
  // 0.0.0.0 so the app is reachable from outside the container
  app.listen(port, "0.0.0.0", () => console.log(`Listening on ${port}`));
}

start();
