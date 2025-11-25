import { saveIdeaToCloudant } from "../services/cloudant.js";
import { generateIdeaPlan } from "../services/gemini.js";
import { generatePDFBuffer } from "../services/pdfGenerator.js";

// POST /api/idea/validate
export async function validateIdea(req, res) {
    try {
        const { idea } = req.body;

        if (!idea || idea.trim().length === 0) {
            return res.status(400).json({ error: "Idea is required." });
        }

        // Generate AI response from Gemini
        const aiResponse = await generateIdeaPlan(idea);

        // Save in Cloudant (light logging)
        await saveIdeaToCloudant({
            idea,
            result: aiResponse,
            created_at: new Date().toISOString(),
        });

        return res.json({
            success: true,
            result: aiResponse,
        });
    } catch (error) {
        console.error("Validation error:", error);
        return res.status(500).json({
            success: false,
            error: error.message || "Internal server error.",
        });
    }
}

// POST /api/idea/download-pdf
export async function downloadPDF(req, res) {
    try {
        const { content } = req.body;

        if (!content || content.trim().length === 0) {
            return res.status(400).json({ error: "PDF content missing" });
        }

        const pdfBuffer = await generatePDFBuffer(content);

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=IdeaVerse_Report.pdf"
        );

        return res.send(pdfBuffer);
    } catch (error) {
        console.error("PDF Error:", error);
        return res.status(500).json({
            success: false,
            error: "Failed to generate PDF",
        });
    }
}
