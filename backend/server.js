import dotenv from "dotenv";
dotenv.config({ path: "./.env" });


import express from 'express';
import cors from 'cors';
import ideaRoutes from './routes/ideaRoute.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/idea', ideaRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

app.get("/api/test", (req, res) => {
  res.send("API is working");
});
