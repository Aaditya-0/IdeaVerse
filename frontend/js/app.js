console.log("Loaded API_BASE_URL:", window.API_BASE_URL);

// Markdown → HTML converter
function markdownToHtml(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")   // **bold**
        .replace(/\*(.*?)\*/g, "<em>$1</em>")               // *italic*
        .replace(/(?:\r\n|\r|\n)/g, "<br>");                // line breaks
}

// DOM elements
const ideaForm = document.getElementById("ideaForm");
const ideaInput = document.getElementById("ideaInput");
const submitBtn = document.getElementById("submitBtn");
const btnText = submitBtn.querySelector(".btn-text");
const btnLoading = submitBtn.querySelector(".btn-loading");

const resultsSection = document.getElementById("results");
const resultsContent = document.getElementById("resultsContent");
const errorBox = document.getElementById("error");
const downloadPdfBtn = document.getElementById("downloadPdf");

let lastRawResult = "";

// ---- FORM SUBMIT HANDLER ----
ideaForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const idea = ideaInput.value.trim();
    if (!idea) {
        showError("Please enter your startup idea.");
        return;
    }

    clearError();
    setLoading(true);
    resultsSection.style.display = "none";
    resultsContent.innerHTML = "";
    lastRawResult = "";

    try {
        const resp = await fetch(`${window.API_BASE_URL}/validate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idea })
        });

        const rawText = await resp.text(); // read raw first for debugging

        if (!resp.ok) {
            console.error("Backend error body:", rawText);
            throw new Error(`Request failed: ${resp.status}`);
        }

        let data;
        try {
            data = JSON.parse(rawText);
        } catch (e) {
            console.error("Response was not valid JSON:", rawText);
            throw new Error("Server returned invalid JSON");
        }

        console.log("Validate response:", data);

        if (!data.success) {
            throw new Error(data.error || "Validation failed");
        }

        const resultText = data.result || "";
        lastRawResult = resultText;

        // Convert markdown → HTML and show
        resultsContent.innerHTML = markdownToHtml(resultText);
        resultsSection.style.display = "block";

    } catch (err) {
        console.error(err);
        showError(err.message || "Something went wrong. Please try again.");
    } finally {
        setLoading(false);
    }
});

// ---- PDF DOWNLOAD HANDLER ----
downloadPdfBtn.addEventListener("click", async () => {
    if (!lastRawResult) {
        showError("Generate a plan before downloading the PDF.");
        return;
    }

    try {
        const resp = await fetch(`${window.API_BASE_URL}/download-pdf`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: lastRawResult })
        });

        if (!resp.ok) {
            const errorText = await resp.text();
            console.error("PDF backend error:", errorText);
            throw new Error("Failed to generate PDF");
        }

        const blob = await resp.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "IdeaVerse_Report.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
    } catch (err) {
        console.error(err);
        showError("Could not download PDF. Please try again.");
    }
});

// ---- UI HELPERS ----
function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    btnText.style.display = isLoading ? "none" : "inline-flex";
    btnLoading.style.display = isLoading ? "inline-flex" : "none";
}

function showError(msg) {
    errorBox.textContent = msg;
    errorBox.style.display = "block";
}

function clearError() {
    errorBox.textContent = "";
    errorBox.style.display = "none";
}
