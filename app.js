const express = require("express");
const jwt = require("jsonwebtoken");
const productsRoutes = require("./routers/products.route");
const { verifyToken, isAdmin } = require("./middleware/auth.middleware");

const app = express();
app.use(express.json());



//Middleware para leer JSON
// Usuarios definidos

const users = [
  {
    id: 1,
    email: "admin@mail.com",
    password: "12345",
    role: "admin"
  },
  {
    id: 2,
    email: "user@mail.com",
    password: "54321",
    role: "user"
  }
];

app.post("/login", (req, res) => {
  console.log("BODY:", req.body);
  const { email, password } = req.body;

  const foundUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!foundUser) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }



  const token = jwt.sign({
      id: foundUser.id,
      email: foundUser.email,
      role: foundUser.role
    }, "secreto123", {
    expiresIn: "1h" }
  );

  res.status(200).json({ message: "Login exitoso", token });
});

app.get("/perfil", verifyToken, (req, res) => {
  res.status(200).json({ message: "Perfil del usuario", user: req.user });
});



//Rutas
app.use("/products", productsRoutes);

module.exports = app;