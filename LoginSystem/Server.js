const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Handle form submission
app.post("/register", (req, res) => {
  console.log("Form Data:", req.body); // <-- This prints to terminal
  res.send("Registration received!");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
