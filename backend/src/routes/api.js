import express from "express";
import authController from "../controllers/authController.js";
import bookController from "../controllers/book.controller.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import aclMiddleware from "../middlewares/aclMiddleware.js";
import { ROLES } from "../utils/constants.js";
import mediaMiddleware from "../middlewares/mediaMiddleware.js";
import mediaController from "../controllers/mediaController.js";

const router = express.Router();

router.post("/test", [
  authMiddleware,
  aclMiddleware([ROLES.MEMBER, ROLES.ADMIN]),
  (req, res) => {
    res.status(200).json({
      message: "Access granted",
    });
  },
]);

router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);
router.get("/auth/me", authMiddleware, authController.me);
router.post("/auth/activation", authController.activation);

router.post("/media/upload-single", [
  authMiddleware,
  aclMiddleware([ROLES.ADMIN, ROLES.MEMBER]),
  mediaMiddleware.single("file"),
  mediaController.single,
]);
router.post("/media/upload-multiple", [
  authMiddleware,
  aclMiddleware([ROLES.ADMIN, ROLES.MEMBER]),
  mediaMiddleware.multiple("files"),
  mediaController.multiple,
]);
router.delete(
  "/media/remove",
  [authMiddleware, aclMiddleware([ROLES.ADMIN, ROLES.MEMBER]), mediaController.remove]
);

// Book routes
router.get(
  "/book",
  [authMiddleware, aclMiddleware([ROLES.ADMIN]), bookController.getBooks]
);

router.get(
  "/book/:id",
  [authMiddleware, aclMiddleware([ROLES.ADMIN]), bookController.getBookById]
);

router.post(
  "/book",
  [authMiddleware, aclMiddleware([ROLES.ADMIN]), bookController.createBook]
);

router.put(
  "/book/:id",
  [authMiddleware, aclMiddleware([ROLES.ADMIN]), bookController.updateBook]
);

router.delete(
  "/book/:id",
  [authMiddleware, aclMiddleware([ROLES.ADMIN]), bookController.deleteBook]
);

export default router;
