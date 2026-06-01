import express from "express";
import { registerFarmer, loginFarmer } from "../controllers/farmerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/register", registerFarmer);
router.post("/login", loginFarmer);
router.get("/profile", protect, (req, res) => {
  res.json(req.farmer);
});

export default router;
