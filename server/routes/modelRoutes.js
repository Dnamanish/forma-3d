
import express from "express";
import upload from "../config/multer.js";
import { uploadModel } from "../controllers/modelController.js";

const router = express.Router();

router.post("/upload", upload.single("model"), uploadModel);

export default router;
