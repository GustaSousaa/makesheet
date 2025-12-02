// server/controllers/user.controller.js

const UserService = require("../services/user.service");

function register(req, res) {
  const { name, email, password } = req.body;

  if (UserService.getUserByEmail(email)) {
    return res.status(400).json({ error: "Email já cadastrado" });
  }

  const user = UserService.createUser(name, email, password);
  return res.status(201).json(user);
}

function login(req, res) {
  const { email, password } = req.body;

  const user = UserService.getUserByEmail(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  return res.json({ message: "Login realizado", user });
}

function list(req, res) {
  return res.json(UserService.getUsers());
}

function update(req, res) {
  const { id } = req.params;
  const updated = UserService.updateUser(id, req.body);

  if (!updated) return res.status(404).json({ error: "Usuário não encontrado" });

  return res.json(updated);
}

function remove(req, res) {
  const { id } = req.params;

  const success = UserService.deleteUser(id);
  if (!success) return res.status(404).json({ error: "Usuário não encontrado" });

  return res.json({ message: "Usuário removido" });
}

module.exports = {
  register,
  login,
  list,
  update,
  remove
};