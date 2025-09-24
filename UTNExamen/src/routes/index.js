const express = require("express");
const router = express.Router();
router.use("/usuarios", require("./usuarioRoutes"));
router.use("/productos", require("./productoRoutes"));
router.use("/pedidos", require("./pedidoRoutes"));
module.exports = router;
