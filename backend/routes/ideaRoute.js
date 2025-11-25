import express from "express";
import { validateIdea, downloadPDF } from "../controllers/ideaController.js";

const router = express.Router();

router.post("/validate", validateIdea);
router.post("/download-pdf", downloadPDF);

export default router;
