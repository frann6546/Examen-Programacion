const db = require("../config/db")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const getUsuarios = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, nombre, email, rol, creado_en FROM usuarios"
    )
    res.json(rows)
  } catch (err) {
    console.error("Error en getUsuarios:", err)
    res.status(500).json({ error: err.message })
  }
}

const registerUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body
    const hashed = await bcrypt.hash(password, 10)

    const [result] = await db.query(
      "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
      [nombre, email, hashed, rol]
    )

    res.status(201).json({
      id: result.insertId,
      nombre,
      email,
      rol
    })
  } catch (err) {
    console.error("Error en registerUsuario:", err)
    res.status(500).json({ error: err.message })
  }
}

const loginUsuario = async (req, res) => {
  console.log("Body recibido en login:", req.body)
  try {
    const { email, password } = req.body
    const [rows] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email])

    if (rows.length === 0) {
      return res.status(400).json({ error: "Usuario no encontrado" })
    }

    const usuario = rows[0]
    console.log("Usuario encontrado:", usuario)

    const match = await bcrypt.compare(password, usuario.password)

    if (!match) {
      return res.status(400).json({ error: "Contraseña incorrecta" })
    }

    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "2h" }
    )

    console.log("JWT generado:", token)

    res.json({ message: "Login exitoso", token })
  } catch (err) {
    console.error("Error en loginUsuario:", err)
    res.status(500).json({ error: err.message })
  }
}

const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params
    await db.query("DELETE FROM usuarios WHERE id = ?", [id])
    res.json({ message: "Usuario eliminado correctamente" })
  } catch (err) {
    console.error("Error en eliminarUsuario:", err)
    res.status(500).json({ error: err.message })
  }
}

module.exports = {
  getUsuarios,
  registerUsuario,
  loginUsuario,
  eliminarUsuario
}
