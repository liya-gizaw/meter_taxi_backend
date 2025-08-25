"use strict";

const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../services/userService");
const { canViewUser, canEditUser, canDeleteUser, isAdmin } = require("../services/permissionService");

// Admin: list all users
async function listAllUsers(req, res, next) {
  try {
    if (!isAdmin(req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
}

// Admin/self: get user details
async function getUserDetails(req, res, next) {
  try {
    const { userId } = req.params;
    if (!canViewUser(req.user, userId)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const user = await getUserById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    next(error);
  }
}

// Admin: create user (optional)
async function createUserAccount(req, res, next) {
  try {
    if (!isAdmin(req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const user = await createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

// Admin/self: update user
async function updateUserDetails(req, res, next) {
  try {
    const { userId } = req.params;
    if (!canEditUser(req.user, userId)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const updated = await updateUser(userId, req.body);
    if (!updated) return res.status(404).json({ message: "User not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

// Admin: delete user
async function deleteUserAccount(req, res, next) {
  try {
    const { userId } = req.params;
    if (!canDeleteUser(req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const ok = await deleteUser(userId);
    if (!ok) return res.status(404).json({ message: "User not found" });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listAllUsers,
  getUserDetails,
  createUserAccount,
  updateUserDetails,
  deleteUserAccount,
};

