const jwt = require("jsonwebtoken");

function verifyToken(req, res, next){
  const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: "Token no proporcionado" });
    }
    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token, "secreto123");
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: "token invalido o expirado" });
    }
}

function isAdmin(req, res, next) {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Acceso denegado: solo administradores" });
    }
    next();
}

module.exports = { verifyToken, isAdmin };