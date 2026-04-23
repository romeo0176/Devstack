const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("DevStack Backend Running 🚀");
});

app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Romeo" },
    { id: 2, name: "DevStack User" }
  ];

  res.json(users);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});