const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");

router.post("/register", usuarioController.registerUsuario);
router.post("/login", usuarioController.loginUsuario);
router.get("/", usuarioController.getUsuarios);

module.exports = router;
