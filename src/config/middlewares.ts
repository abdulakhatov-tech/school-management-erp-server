import cors, { CorsOptions } from "cors";
import helmet, { HelmetOptions } from "helmet";
import i18nHttpMiddleware from "i18next-http-middleware";
import express, { Application, Request, Response, NextFunction } from "express";

import i18n from "../i18n";
import config from "./env";
import { apiErrorHandler } from "../errors/api";
import { CustomError } from "../interfaces/general";

export const configureMiddlewares = (app: Application): void => {
  // Helmet options
  const helmetOptions: HelmetOptions = {
    contentSecurityPolicy: false,
    frameguard: { action: "deny" },
  };

  // CORS options
  const corsOptions: CorsOptions = {
    origin: config.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200,
  };

  app.use(helmet(helmetOptions));
  app.use(cors(corsOptions));
  app.use(express.json());
  app.use(i18nHttpMiddleware.handle(i18n));
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static("public"));

  // API routes
  app.use("/api", require("../routes").default);

  // Handle unknown routes
  app.all("*", (req: Request, res: Response, next: NextFunction) => {
    const err: CustomError = new Error(
      `Can't find ${req.originalUrl} on the server!`
    );
    err.statusCode = 404;
    next(err);
  });

  // Error handler
  app.use(apiErrorHandler as any);
};
