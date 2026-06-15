const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require("../controllers/userController");

router.get("/", verifyToken, authorizeRole(["Admin"]), getAllUsers);
router.get("/:id", verifyToken, authorizeRole(["Admin"]), getUserById);
router.post("/", verifyToken, authorizeRole(["Admin"]), createUser);
router.put("/:id", verifyToken, authorizeRole(["Admin"]), updateUser);
router.delete("/:id", verifyToken, authorizeRole(["Admin"]), deleteUser);

module.exports = router;