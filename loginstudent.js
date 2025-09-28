
const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");
const feachMarksRouter = require("./feachmarks");
const MySQLStore = require("express-mysql-session")(session);
const connection = require("./connection");
const crypto = require("crypto");
const encoder = bodyParser.urlencoded();
const secretKey = crypto.randomBytes(64).toString("hex");
const sessionStore = new MySQLStore({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "Abhi@1519",
  database: "project",
  createDatabaseTable: true,
  schema: {
    tableName: "sessions",
  },
});

const loginApp = express();
loginApp.use("/assets", express.static("assets"));

loginApp.use(
  session({
    secret: secretKey,
    resave: true,
    saveUninitialized: true,
    store: sessionStore,
  })
);

loginApp.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "loginstu.html"));
});

loginApp.post("/", encoder, function (req, res) {
  var userId = req.body.userid;
  var password = req.body.password;
  connection.query(
    "SELECT student.Student_Name, student_login.Student_Id FROM student JOIN student_login ON student_login.Student_Id = student.Student_Id WHERE student.Student_Id = ? AND student_login.Password = ?",
    [userId, password],
    function (error, results, fields) {
      if (error) {
        console.error("Error fetching student:", error);
        res.status(500).send("Internal Server Error");
        return;
      }

      if (results.length > 0) {
        const studentId = results[0].Student_Id;
        const studentName = results[0].Student_Name;
        req.session.student = { studentId, studentName };
        res.cookie('studentId', studentId); // Set studentId as a cookie
        console.log("Session data after login:", req.session);
        res.redirect(`http://localhost:4002/?studentId=${studentId}`);
      } else {
        res.redirect("/");
      }
    }
  );
});

const loginPort = 4001;
loginApp.listen(loginPort, function () {
  console.log(`Login Server is running at http://localhost:${loginPort}`);
});

const studentApp = express();

studentApp.set("view engine", "ejs");
studentApp.use("/assets", express.static("assets"));
studentApp.use("/", feachMarksRouter(connection));
studentApp.use(
  session({
    secret: secretKey,
    resave: true,
    saveUninitialized: true,
    store: sessionStore,
  })
);

studentApp.get("/", function (req, res) {
  console.log("Session ID before rendering student page:", req.sessionID);
  console.log("Session data before rendering student page:", req.session);

  if (req.session && req.session.student) {
    const { studentId, studentName } = req.session.student;
    res.render("student", { studentName, studentId });
  } else {
    res.render("student", {
      studentName: "Default Name",
      studentId: "Default Id",
    });
  }
});


const studentPort = 4002;
studentApp.listen(studentPort, function () {
  console.log(`Student Server is running at http://localhost:${studentPort}`);
});

module.exports = {
  loginApp: loginApp,
  loginPort: loginPort,
};
