const express = require("express")
const router = express.Router()
const { getPedidos, createPedido, deletePedido } = require("../controllers/pedidoController")

router.get("/", getPedidos)
router.post("/", createPedido)
router.delete("/:id", deletePedido)

module.exports = router
