"use strict";

/**
 * Profile Service (merged: admin + user)
 *
 * NOTE: Replace the in-memory store with your database layer.
 */

const profiles = new Map();

let seeded = false;
function seedProfilesIfNeeded() {
  if (seeded) return;
  profiles.set("1", { userId: "1", bio: "I am the admin.", avatarUrl: null });
  profiles.set("2", { userId: "2", bio: "I am a regular user.", avatarUrl: null });
  seeded = true;
}

async function getProfileByUserId(userId) {
  seedProfilesIfNeeded();
  return profiles.get(String(userId)) || null;
}

async function updateProfileByUserId(userId, updateData) {
  seedProfilesIfNeeded();
  const id = String(userId);
  const existing = profiles.get(id) || { userId: id };
  const updated = { ...existing, ...updateData, userId: id };
  profiles.set(id, updated);
  return updated;
}

module.exports = {
  getProfileByUserId,
  updateProfileByUserId,
};

