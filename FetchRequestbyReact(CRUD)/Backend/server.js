const express = require("express");
const cors    = require("cors");

const app = express();
let port  = 3000;
let newId = 5;

app.use(cors());
app.use(express.json()); 

let users = [
  { name: "Suhaib", password: "123", id: 1 },
  { name: "Scooby", password: "123", id: 2 },
  { name: "Neha",   password: "123", id: 3 },
  { name: "Rohan",  password: "123", id: 4 },
];


app.get("/", (req, res) => {
  res.json(users);
});


app.get("/:id", (req, res) => {
  let id   = parseInt(req.params.id);
  let user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User nahi mila" });
  }

  res.json(user);
});


app.post("/", (req, res) => {
  let { name, password } = req.body;
  let id = parseInt(req.body.id)

  // validation
  if (!name || !password) {
    return res.status(400).json({ message: "Name aur password dono do" });
  }

  let newUser = {
    name     : name,
    password : password,
    id       : id,
  };

  users.push(newUser);
  console.log("New user add ", newUser)
  res.status(201).json({ message: "User ban gaya!", users });
});


app.put("/:id", (req, res) => {
  let id    = parseInt(req.params.id);
  let index = users.findIndex(u => u.id === id);

  // user mila nahi
  if (index === -1) {
    return res.status(404).json({ message: "User nahi mila" });
  }

  let { name, password } = req.body;

  // sirf woh fields update karo jo bheje hain
  if (name)     users[index].name     = name;
  if (password) users[index].password = password;

  res.json({ message: "User update ho gaya!", user: users[index] });
});


app.delete("/:id", (req, res) => {
  let id          = parseInt(req.params.id); //int me convert krke id varible me store krenge
  let deletedUser = users.find(u => u.id === id);

  // user mila nahi
  if (!deletedUser) {
    return res.status(404).json({ message: "User nahi mila" });
  }

  users = users.filter(u => u.id !== id);
  console.log("Deleted User data" ,deletedUser)

  res.json({ message: "User delete ho gaya!", users });
});

app.listen(port, () => {
  console.log(`Server chal raha hai → http://localhost:${port}`);
});