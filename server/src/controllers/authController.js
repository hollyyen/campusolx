import { generateToken } from "../utils/generateToken.js";

// Called after passport google strategy succeeds
export const googleCallback = (req, res) => {
  const token = generateToken(req.user._id);

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  // Redirect back to the frontend
  res.redirect(`${process.env.CLIENT_URL}/auth/success`);
};

export const getMe = (req, res) => {
  res.json({ user: req.user });
};

export const logout = (req, res) => {
  res.clearCookie("token", { httpOnly: true, secure: true, sameSite: "none" });
  res.json({ message: "Logged out" });
};

export const authFailure = (req, res) => {
  res.redirect(`${process.env.CLIENT_URL}/login?error=unauthorized_email`);
};
