const express = require("express");
const router = express.Router();
const {
  crearUsuario,
  obtenerUsuarios,
  eliminarUsuario
} = require("../controllers/userController");

router.post("/", crearUsuario);
router.get("/", obtenerUsuarios);
router.delete("/:id", eliminarUsuario);

module.exports = router;