exports.home = (req, res) => {
  if (req.cookies.user) {
    res.send("Welcome back " + req.cookies.user);
  } else {
    res.send("Welcome to course platform");
  }
};

exports.login = (req, res) => {
  const username = req.body.username;
  const role = req.body.role;

  req.session.username = username;
  req.session.role = role;

  res.cookie("user", username);
  res.send("login successful");
};

exports.courses = (req, res) => {
  if (req.session.username) {
    res.send("view the courses");
  } else {
    res.send("plz login first");
  }
};

exports.createCourse = (req, res) => {
  if (req.session.role === "instructor") {
    res.send("create course page");
  } else {
    res.send("access denied");
  }
};

exports.profile = (req, res) => {
  res.send(req.session.username + req.session.role);
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.clearCookie("connect.sid");
  res.send("logged out");
};