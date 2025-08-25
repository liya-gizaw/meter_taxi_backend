"use strict";

const express = require("express");
const router = express.Router();

const { getProfile, updateProfile } = require("../controllers/profileController");

function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  next();
}

// Admin/self allowed by controller permission checks
router.get("/:userId", requireAuth, getProfile);
router.patch("/:userId", requireAuth, updateProfile);

module.exports = router;

