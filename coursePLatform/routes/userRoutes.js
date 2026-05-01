const express = require("express");
const router = express.Router();

const {
  home,
  login,
  courses,
  createCourse,
  profile,
  logout
} = require("../controllers/userController");

router.get("/", home);
router.post("/login", login);
router.get("/courses", courses);
router.get("/create-course", createCourse);
router.get("/profile", profile);
router.get("/logout", logout);

module.exports = router;