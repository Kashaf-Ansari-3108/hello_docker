const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Harry",
      age: 23,
    },
    {
      id: 2,
      name: "Hermione Granger",
      age: 22,
    },
    {
      id: 3,
      name: "Ron",
      age: 25,
    },
  ]);
});

app.listen(5000, () => {
  console.log("App is running on 5000 PORT in nodemon");
});
