import fs from "fs/promises";
import { NextFunction, Request, Response } from "express";

import cloudinary from "../../config/cloudinary";

// Extend Request interface to include multer's file
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

export const uploadImage = async (
  req: MulterRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new Error("upload.errors.fileNotUploaded");
    }

    if (req.file && Array.isArray(req.file)) {
      throw new Error("upload.errors.multipleFilesNotAllowed");
    }

    // Process the image here using the uploaded file
    const imgUrl = await cloudinary.uploader.upload(req?.file?.path, {
      folder: "crm",
    });

    // Remove the file from the local filesystem
    await fs.unlink(req?.file?.path);

    res.status(200).json({
      success: true,
      message: req.t("upload.success.successMessage"),
      imgUrl: imgUrl?.secure_url,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadMultipleImages = async (
  req: MulterRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.files || !Array.isArray(req.files)) {
      throw new Error("upload.errors.filesNotUploaded");
    }

    if (req.files.length > 4) {
      throw new Error("upload.errors.maxFilesExceeded");
    }

    const imgUrls: string[] = await Promise.all(
      req.files.map(async (file) => {
        const imgUrl = await cloudinary.uploader.upload(file.path, {
          folder: "crm",
        });

        // Remove the file from the local filesystem
        await fs.unlink(file.path);

        return imgUrl?.secure_url;
      })
    );

    res.status(200).json({
      success: true,
      message: req.t("upload.success.successMessages"),
      imgUrls,
    });
  } catch (error) {
    next(error);
  }
};
