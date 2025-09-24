const db = require("../config/db")

const getPedidos = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.fecha, u.nombre AS usuario, 
             GROUP_CONCAT(pr.nombre, ' x', pp.cantidad SEPARATOR ', ') AS productos
      FROM pedidos p
      JOIN usuarios u ON p.usuario_id = u.id
      JOIN pedido_productos pp ON p.id = pp.pedido_id
      JOIN productos pr ON pp.producto_id = pr.id
      GROUP BY p.id, p.fecha, u.nombre
    `)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const createPedido = async (req, res) => {
  const connection = await db.getConnection()
  try {
    const { usuario_id, productos } = req.body

    await connection.beginTransaction()

    const [result] = await connection.query(
      "INSERT INTO pedidos (usuario_id) VALUES (?)",
      [usuario_id]
    )
    const pedidoId = result.insertId

    for (const prod of productos) {
      await connection.query(
        "INSERT INTO pedido_productos (pedido_id, producto_id, cantidad) VALUES (?, ?, ?)",
        [pedidoId, prod.id, prod.cantidad]
      )
    }

    await connection.commit()
    res.status(201).json({ message: "Pedido creado", pedidoId })
  } catch (err) {
    await connection.rollback()
    res.status(500).json({ error: err.message })
  } finally {
    connection.release()
  }
}

const deletePedido = async (req, res) => {
  try {
    const { id } = req.params
    await db.query("DELETE FROM pedido_productos WHERE pedido_id=?", [id])
    await db.query("DELETE FROM pedidos WHERE id=?", [id])
    res.json({ message: "Pedido eliminado" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getPedidos, createPedido, deletePedido }
