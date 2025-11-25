import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); // FORCE dotenv load for Windows/OneDrive issues

console.log("DEBUG Cloudant URL:", process.env.CLOUDANT_URL);
console.log("DEBUG Cloudant API KEY:", process.env.CLOUDANT_API_KEY);
console.log("DEBUG Cloudant DB:", process.env.CLOUDANT_DB);

import { CloudantV1 } from "@ibm-cloud/cloudant";
import { IamAuthenticator } from "ibm-cloud-sdk-core";

// --- VALIDATION ---
if (!process.env.CLOUDANT_API_KEY) {
    throw new Error("❌ CLOUDANT_API_KEY missing in .env file");
}
if (!process.env.CLOUDANT_URL) {
    throw new Error("❌ CLOUDANT_URL missing in .env file");
}

// --- CREATE CLIENT ---
export const cloudantClient = new CloudantV1({
    authenticator: new IamAuthenticator({
        apikey: process.env.CLOUDANT_API_KEY,
    }),
    serviceUrl: process.env.CLOUDANT_URL,
});

// --- BASIC FUNCTIONS ---
export async function saveIdeaToCloudant(data) {
    try {
        const result = await cloudantClient.postDocument({
            db: process.env.CLOUDANT_DB,
            document: data,
        });

        console.log("Cloudant Save Success:", result.result);
        return result.result;
    } catch (err) {
        console.error("Cloudant Save Error:", err);
        throw err;
    }
}

export async function getAllIdeas() {
    try {
        const result = await cloudantClient.postAllDocs({
            db: process.env.CLOUDANT_DB,
            includeDocs: true,
        });

        return result.result.rows;
    } catch (err) {
        console.error("Cloudant Fetch Error:", err);
        throw err;
    }
}
