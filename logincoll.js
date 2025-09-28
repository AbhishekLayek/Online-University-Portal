const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");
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
  res.sendFile(path.join(__dirname, "logincoll.html"));
});

loginApp.post("/", encoder, function (req, res) {
  var userId = req.body.userid;
  var password = req.body.password;
  connection.query(
    "SELECT college.College_Name, college_login.College_Id FROM college JOIN college_login ON college_login.College_Id = college.College_Id WHERE college.College_Id = ? AND college_login.Password = ?",
    [userId, password],
    function (error, results, fields) {
      if (error) {
        console.error("Error fetching student:", error);
        res.status(500).send("Internal Server Error");
        return;
      }

      if (results.length > 0) {
        const collegeId = results[0].College_Id;
        const collegeName = results[0].College_Name;
        req.session.college = { collegeId, collegeName };
        res.cookie('collegeId', collegeId); // Set studentId as a cookie
        console.log("Session data after login:", req.session);
        res.redirect(`http://localhost:4112/?collegeId=${collegeId}`);
      } else {
        res.redirect("/");
      }
    }
  );
});

const loginPort = 4991;
loginApp.listen(loginPort, function () {
  console.log(`Login Server is running at http://localhost:${loginPort}`);
});

const collegeApp = express();

collegeApp.set("view engine", "ejs");
collegeApp.use("/assets", express.static("assets"));
collegeApp.use(
  session({
    secret: secretKey,
    resave: true,
    saveUninitialized: true,
    store: sessionStore,
  })
);

collegeApp.get("/", function (req, res) {
  console.log("Session ID before rendering college page:", req.sessionID);
  console.log("Session data before rendering college page:", req.session);

  if (req.session && req.session.college) {
    const { collegeId, collegeName } = req.session.college;
    res.render("collegeCenter", { collegeName, collegeId });
  } else {
    res.render("collegeCenter", {
      collegeName: "Default Name",
      collegeId: "Default Id",
    });
  }
});


const collegePort = 4112;
collegeApp.listen(collegePort, function () {
  console.log(`College Server is running at http://localhost:${collegePort}`);
});

module.exports = {
  loginApp: loginApp,
  loginPort: loginPort,
};
