import { Router } from "express";
import { body } from "express-validator";
import {
  getProfile,
  login,
  register,
  updateProfile,
} from "../controllers/authController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

const emailValidator = body("email").isEmail().withMessage("Valid email required");
const passwordValidator = body("password")
  .isLength({ min: 6 })
  .withMessage("Password must be at least 6 characters");
const nameValidator = body("name")
  .isLength({ min: 2 })
  .withMessage("Name must be at least 2 characters");

router.post("/register", [nameValidator, emailValidator, passwordValidator], register);
router.post("/login", [emailValidator, passwordValidator], login);
router.get("/me", authMiddleware, getProfile);
router.put("/me", authMiddleware, updateProfile);

export default router;
