"use strict";

const { getProfileByUserId, updateProfileByUserId } = require("../services/profileService");
const { canViewUser, canEditUser } = require("../services/permissionService");

async function getProfile(req, res, next) {
  try {
    const { userId } = req.params;
    if (!canViewUser(req.user, userId)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const profile = await getProfileByUserId(userId);
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const { userId } = req.params;
    if (!canEditUser(req.user, userId)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const profile = await updateProfileByUserId(userId, req.body);
    res.json(profile);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfile,
  updateProfile,
};

