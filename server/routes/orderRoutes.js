const express = require("express");
const { body, validationResult } = require("express-validator");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");
const { verifyAccessToken } = require("../middleware/authMiddleware");
const { requireAdmin, requireCustomer } = require("../middleware/roleMiddleware");

const router = express.Router();


const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      code: "VALIDATION_ERROR",
      data: errors.array(),
    });
  }

  next();
};


router.post(
  "/",
  verifyAccessToken,
  requireCustomer,
  [body("items").isArray({ min: 1 }).withMessage("items must be a non-empty array."), handleValidationErrors],
  createOrder
);


router.get("/my-orders", verifyAccessToken, requireCustomer, getMyOrders);


router.get("/", verifyAccessToken, requireAdmin, getAllOrders);


router.put(
  "/:id/status",
  verifyAccessToken,
  requireAdmin,
  [body("status").notEmpty().withMessage("status is required."), handleValidationErrors],
  updateOrderStatus
);

module.exports = router;
