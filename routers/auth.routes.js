const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// Usuario definido manualmente
const USER = "admin";
const PASSWORD = "12345";

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== USER || password !== PASSWORD) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  const token = jwt.sign(
    { username: USER },
    "secretKey",
    { expiresIn: "1h" }
  );

  res.json({ token });
});

module.exports = router;