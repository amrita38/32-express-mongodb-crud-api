const express = require("express");
const app = express();

const userModel = require("./usermodel");

PORT = 3000;

app.get("/", (req, res) => {
  res.send("hey");
});

app.get("/create", async (req, res) => {
  let createduser = await userModel.create({
    name: "amrita",
    email: "amrita@gmail.com",
    username: "amritashaw",
  });
  res.send(createduser);
});

app.get("/read", async (req, res) => {
  let users = await userModel.find();
  res.send(users);
});

app.get("/update", async (req, res) => {
  let updateduser = await userModel.findOneAndUpdate(
    { username: "amritashaw" },
    { name: "amrita rani shaw" },
    { new: true },
  );
  res.send(updateduser);
});

app.get("/delete", async (req, res) => {
  let deleteduser = await userModel.findOneAndDelete({username:"amritashaw"})
  res.send(deleteduser);
});

app.listen(PORT, () => {
  console.log(`Server running on: http://localhost:${PORT}`);
});


