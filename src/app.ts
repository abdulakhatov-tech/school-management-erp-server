import express, { Application } from "express";
import { configureMiddlewares } from "./config/middlewares";

const app: Application = express();

// Configure middlewares
configureMiddlewares(app);

export default app;
