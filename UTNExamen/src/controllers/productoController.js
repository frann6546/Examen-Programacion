const db = require("../config/db")

const getProductos = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM productos")
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const createProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body
    const [result] = await db.query(
      "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)",
      [nombre, descripcion, precio, stock]
    )
    res.status(201).json({ id: result.insertId, nombre, descripcion, precio, stock })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const updateProducto = async (req, res) => {
  try {
    const { id } = req.params
    const { nombre, descripcion, precio, stock } = req.body
    await db.query(
      "UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=? WHERE id=?",
      [nombre, descripcion, precio, stock, id]
    )
    res.json({ message: "Producto actualizado" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params
    await db.query("DELETE FROM productos WHERE id=?", [id])
    res.json({ message: "Producto eliminado" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getProductos, createProducto, updateProducto, deleteProducto }
