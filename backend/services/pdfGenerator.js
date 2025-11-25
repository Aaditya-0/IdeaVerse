import PDFDocument from "pdfkit";

export function generatePDFBuffer(text) {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument();
            const buffers = [];

            doc.on("data", buffers.push.bind(buffers));
            doc.on("end", () => {
                const pdfData = Buffer.concat(buffers);
                resolve(pdfData);
            });

            doc.font("Helvetica").fontSize(14).text(text, {
                align: "left",
            });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
}
