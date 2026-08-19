import express from "express";
import {
  requestPurchase,
  updateTransactionStatus,
  getMyTransactions,
} from "../controllers/transactionController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.get("/", getMyTransactions);
router.post("/", requestPurchase);
router.patch("/:id", updateTransactionStatus);

export default router;
