// server/routes/user.routes.js

const express = require("express");
const router = express.Router();
const UserController = require("../controllers/user.controller");

// registro
router.post("/register", UserController.register);

// login
router.post("/login", UserController.login);

// listar
router.get("/", UserController.list);

// atualizar
router.put("/:id", UserController.update);

// deletar
router.delete("/:id", UserController.remove);

module.exports = router;