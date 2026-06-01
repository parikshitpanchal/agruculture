import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import farmerRoutes from "./routes/farmerRoutes.js";
import farmRoutes from "./routes/farmRoutes.js";

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/farmers", farmerRoutes);

app.use("/api/farms", farmRoutes);


app.get("/", (req, res) => {
  res.send("Agriculture API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});