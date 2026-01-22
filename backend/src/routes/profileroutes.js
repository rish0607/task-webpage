import express from "express";
import { protect } from "../middleware/authmiddle.js";
import { getProfile } from "../controllers/profileController.js";

const router = express.Router();

router.get("/", protect, getProfile);

export default router;
