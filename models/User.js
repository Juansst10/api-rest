const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  creado: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);