const session = require("express-session");

module.exports = session({
  secret: "abc123",
  resave: false,
  saveUninitialized: true
});