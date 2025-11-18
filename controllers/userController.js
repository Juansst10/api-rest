const User = require("../models/User");

exports.crearUsuario = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.obtenerUsuarios = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.eliminarUsuario = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "Usuario eliminado" });
};