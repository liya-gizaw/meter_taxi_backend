"use strict";

/**
 * User Service (merged: admin + user)
 *
 * NOTE: Replace the in-memory store with your database layer (e.g., Prisma, Mongoose, SQL ORM).
 */

/**
 * In-memory user store for illustration only.
 * A real implementation should call out to a repository/ORM.
 */
const users = new Map();

let seeded = false;
function seedUsersIfNeeded() {
  if (seeded) return;
  users.set("1", { id: "1", email: "admin@example.com", name: "Admin", role: "admin" });
  users.set("2", { id: "2", email: "user@example.com", name: "User", role: "user" });
  seeded = true;
}

async function getAllUsers() {
  seedUsersIfNeeded();
  return Array.from(users.values());
}

async function getUserById(userId) {
  seedUsersIfNeeded();
  return users.get(String(userId)) || null;
}

async function createUser(createData) {
  seedUsersIfNeeded();
  const id = String(Date.now());
  const newUser = { id, role: "user", ...createData };
  users.set(id, newUser);
  return newUser;
}

async function updateUser(userId, updateData) {
  seedUsersIfNeeded();
  const id = String(userId);
  const existing = users.get(id);
  if (!existing) return null;
  const updated = { ...existing, ...updateData, id };
  users.set(id, updated);
  return updated;
}

async function deleteUser(userId) {
  seedUsersIfNeeded();
  const id = String(userId);
  const existing = users.get(id);
  if (!existing) return false;
  users.delete(id);
  return true;
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};

