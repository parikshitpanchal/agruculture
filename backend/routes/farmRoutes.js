import express from "express";
import { addFarm, getMyFarms,updateFarm,deleteFarm,getFarmById,searchFarms } from "../controllers/farmController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add", protect, addFarm);
router.get("/my-farms", protect, getMyFarms);
router.get("/search", protect, searchFarms);
router.get("/:id", protect, getFarmById);
router.put("/:id", protect, updateFarm);
router.delete("/:id", protect, deleteFarm);


export default router;