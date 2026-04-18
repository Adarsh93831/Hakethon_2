const express = require("express");
const { body, validationResult } = require("express-validator");
const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");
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


router.get("/", getAllCategories);


router.get("/:id", getCategoryById);


router.post(
  "/",
  verifyAccessToken,
  requireAdmin,
  upload.single("logo"),
  [body("name").trim().notEmpty().withMessage("Category name is required."), handleValidationErrors],
  createCategory
);


router.put(
  "/:id",
  verifyAccessToken,
  requireAdmin,
  upload.single("logo"),
  updateCategory
);


router.delete("/:id", verifyAccessToken, requireAdmin, deleteCategory);

module.exports = router;
