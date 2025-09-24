const jwt = require("jsonwebtoken");
function verifyToken(req, res, next) {
  const h = req.headers.authorization || "";
  const p = h.split(" ");
  if (p.length !== 2 || p[0] !== "Bearer") return res.status(401).json({ message: "No autorizado" });
  try {
    req.user = jwt.verify(p[1], process.env.JWT_SECRET);
    next();
  } catch {
    res.status(403).json({ message: "Token inválido" });
  }
}
function isAdmin(req, res, next) {
  if (!req.user || !["admin","superAdmin"].includes(req.user.rol)) return res.status(403).json({ message: "Permiso denegado" });
  next();
}
function isSuper(req, res, next) {
  if (!req.user || req.user.rol !== "superAdmin") return res.status(403).json({ message: "Permiso denegado" });
  next();
}
module.exports = { verifyToken, isAdmin, isSuper };
