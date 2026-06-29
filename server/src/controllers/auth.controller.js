import asyncHandler from "express-async-handler";
import {
  registerUser,
  loginUser,
  refreshTokens,
  logoutUser,
  requestPasswordReset,
  resetPassword,
} from "../services/auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const out = await registerUser(req.body);
  res.status(201).json(out);
});

export const login = asyncHandler(async (req, res) => {
  const out = await loginUser(req.body);
  res.json(out);
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.body.refreshToken || req.cookies?.refreshToken;
  const out = await refreshTokens(token);
  res.json(out);
});

export const logout = asyncHandler(async (req, res) => {
  await logoutUser(req.user._id, req.body.refreshToken);
  res.json({ ok: true });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});

export const forgot = asyncHandler(async (req, res) => {
  const out = await requestPasswordReset(req.body.email);
  res.json(out);
});

export const reset = asyncHandler(async (req, res) => {
  const out = await resetPassword(req.body.token, req.body.password);
  res.json(out);
});
