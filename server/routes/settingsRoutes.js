import express from "express";
import {
  saveSettings,
  getSettings,
} from "../controllers/settingsController.js";

const router = express.Router();

router.post("/", saveSettings);
router.get("/", getSettings);

export default router;