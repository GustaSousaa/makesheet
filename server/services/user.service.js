// server/services/user.service.js

let users = []; // banco em memória só pra testar
let currentId = 1;

function createUser(name, email, password) {
  const user = {
    id: currentId++,
    name,
    email,
    password
  };

  users.push(user);
  return user;
}

function getUsers() {
  return users;
}

function getUserByEmail(email) {
  return users.find(u => u.email === email);
}

function updateUser(id, data) {
  const user = users.find(u => u.id === Number(id));
  if (!user) return null;

  Object.assign(user, data);
  return user;
}

function deleteUser(id) {
  const index = users.findIndex(u => u.id === Number(id));
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
}

module.exports = {
  createUser,
  getUsers,
  getUserByEmail,
  updateUser,
  deleteUser
};