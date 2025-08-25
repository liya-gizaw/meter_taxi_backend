"use strict";

const express = require("express");
const router = express.Router();

const {
  listAllUsers,
  getUserDetails,
  createUserAccount,
  updateUserDetails,
  deleteUserAccount,
} = require("../controllers/userController");

// Example auth middleware placeholders
function requireAuth(req, res, next) {
  // In real app, populate req.user from session/JWT
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
}

// Admin-only: list all users and create users
router.get("/", requireAuth, requireAdmin, listAllUsers);
router.post("/", requireAuth, requireAdmin, createUserAccount);

// Admin/self: get, update by id; Admin-only: delete
router.get("/:userId", requireAuth, getUserDetails);
router.patch("/:userId", requireAuth, updateUserDetails);
router.delete("/:userId", requireAuth, requireAdmin, deleteUserAccount);

module.exports = router;

