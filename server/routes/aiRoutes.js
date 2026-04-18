const express = require("express");
const { body, validationResult } = require("express-validator");
const { generateProductDetails } = require("../controllers/aiController");
const { verifyAccessToken } = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/roleMiddleware");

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
  "/generate-product-details",
  verifyAccessToken,
  requireAdmin,
  [body("title").trim().notEmpty().withMessage("title is required."), handleValidationErrors],
  generateProductDetails
);

module.exports = router;
