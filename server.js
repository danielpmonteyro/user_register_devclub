const express = require("express");
const app = express();
const { v4: uuid } = require("uuid");
app.use(express.json());
uuid();

let users = [];

app.post("/users", (req, res) => {
  const { name, email, phone_number } = req.body;

  const user = {
    id: uuid(),
    name: name,
    email: email,
    phone_number: phone_number,
    criado_em: new Date(),
  };

  users.push(user);

  res.status(200).send(user);
});

app.get("/users", (req, res) => {
  res.status(200).send(users);
});

app.get("/users/:id", (req, res) => {
  const id = req.params.id

  const indexUser = users.find(user => user.id == id)

  res.status(200).send(indexUser)
})

app.listen(3333, () => {
  console.log("Server is running on http://localhost:3333");
});
