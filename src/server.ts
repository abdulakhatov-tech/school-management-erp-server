import app from "./app";
import config from "./config/env";
import { connectDatabase } from "./config/db";

const startServer = async () => {
  try {
    // Connect to the database
    await connectDatabase();

    // Start the server
    app.listen(config.PORT, () => {
      console.log(`Server is running on port ${config.PORT}.`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    process.exit(1); // Exit on startup failure
  }
};

startServer();
