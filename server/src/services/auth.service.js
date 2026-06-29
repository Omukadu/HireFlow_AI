import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const signAccess = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
  });

const signRefresh = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES || "7d",
  });

export async function registerUser({ name, email, password, role = "candidate" }) {
  const exists = await User.findOne({ email });
  if (exists) throw Object.assign(new Error("Email already in use"), { status: 409 });
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash, role });
  return issueTokens(user);
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select("+password +refreshTokens");
  if (!user) throw Object.assign(new Error("Invalid credentials"), { status: 401 });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw Object.assign(new Error("Invalid credentials"), { status: 401 });
  user.lastLoginAt = new Date();
  return issueTokens(user);
}

async function issueTokens(user) {
  const accessToken = signAccess(user);
  const refreshToken = signRefresh(user);
  user.refreshTokens = [...(user.refreshTokens || []).slice(-4), refreshToken];
  await user.save();
  const safe = user.toObject();
  delete safe.password;
  delete safe.refreshTokens;
  return { user: safe, accessToken, refreshToken };
}

export async function refreshTokens(token) {
  if (!token) throw Object.assign(new Error("No refresh token"), { status: 401 });
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw Object.assign(new Error("Invalid refresh token"), { status: 401 });
  }
  const user = await User.findById(payload.id).select("+refreshTokens");
  if (!user || !user.refreshTokens?.includes(token))
    throw Object.assign(new Error("Refresh token revoked"), { status: 401 });
  user.refreshTokens = user.refreshTokens.filter((t) => t !== token);
  return issueTokens(user);
}

export async function logoutUser(userId, token) {
  const user = await User.findById(userId).select("+refreshTokens");
  if (!user) return;
  user.refreshTokens = (user.refreshTokens || []).filter((t) => t !== token);
  await user.save();
}

export async function requestPasswordReset(email) {
  const user = await User.findOne({ email });
  if (!user) return { ok: true };
  const token = jwt.sign({ id: user._id }, process.env.JWT_ACCESS_SECRET, { expiresIn: "1h" });
  user.resetPasswordToken = token;
  user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();
  // In production, email this link. For demo, return it.
  return { ok: true, resetToken: token };
}

export async function resetPassword(token, newPassword) {
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
  } catch {
    throw Object.assign(new Error("Invalid or expired token"), { status: 400 });
  }
  const user = await User.findById(payload.id).select("+password");
  if (!user) throw Object.assign(new Error("User not found"), { status: 404 });
  user.password = await bcrypt.hash(newPassword, 10);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  return { ok: true };
}
