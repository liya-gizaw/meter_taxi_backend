"use strict";

/**
 * Permission Service
 *
 * Central place to reason about permissions. In small apps you can use
 * middleware directly; in larger apps, keep rules here to stay consistent.
 */

function isAdmin(user) {
  return Boolean(user) && user.role === "admin";
}

function isSelf(user, targetUserId) {
  return Boolean(user) && String(user.id) === String(targetUserId);
}

function canViewUser(requestingUser, targetUserId) {
  return isAdmin(requestingUser) || isSelf(requestingUser, targetUserId);
}

function canEditUser(requestingUser, targetUserId) {
  return isAdmin(requestingUser) || isSelf(requestingUser, targetUserId);
}

function canDeleteUser(requestingUser) {
  return isAdmin(requestingUser);
}

module.exports = {
  isAdmin,
  isSelf,
  canViewUser,
  canEditUser,
  canDeleteUser,
};

