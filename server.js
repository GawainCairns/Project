const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const authRoutes = require("./routes/auth");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true
  })
);

app.use("/", authRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000")
  console.log("Login at http://localhost:3000/login");
  console.log("Register at http://localhost:3000/register");
});