const express = require("express");
const { body, validationResult } = require("express-validator");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { verifyAccessToken } = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/roleMiddleware");
const { upload } = require("../middleware/uploadMiddleware");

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


router.get("/", getProducts);


router.get("/:id", getProductById);


router.post(
  "/",
  verifyAccessToken,
  requireAdmin,
  upload.single("image"),
  [
    body("title").trim().notEmpty().withMessage("Product title is required."),
    body("description").trim().notEmpty().withMessage("Product description is required."),
    body("cost").isNumeric().withMessage("Product cost must be numeric."),
    body("category").notEmpty().withMessage("Product category is required."),
    handleValidationErrors,
  ],
  createProduct
);


router.put("/:id", verifyAccessToken, requireAdmin, upload.single("image"), updateProduct);


router.delete("/:id", verifyAccessToken, requireAdmin, deleteProduct);

module.exports = router;
