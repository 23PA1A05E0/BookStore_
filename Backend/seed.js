const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { seedAll } = require("./utils/seedData");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const runSeed = async () => {
  try {
    await connectDB({ exitOnFailure: true });
    await seedAll();
    process.exit(0);
  } catch (error) {
    console.error("Error with data import", error);
    process.exit(1);
  }
};

runSeed();
