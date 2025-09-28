const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser1 = require("cookie-parser");
const app = express();

const port = 3003;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser1());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use((req, res, next) => {
  const studentId = req.cookies.studentId;
  if (studentId) {
    req.studentId = studentId;
    next();
  } else {
    res.status(401).send("Unauthorized");
  }
});

app.get("/", (req, res) => {
  const studentId = req.studentId;
  connection.query(
    "SELECT * FROM project.student WHERE student.Student_Id=?",
    [studentId],
    (error, results) => {
      if (error) {
        console.error("Error executing MySQL query:", error);
        res.status(500).send("Internal Server Error");
        return;
      }
      res.render("studentdetails", { students: results });
    }
  );
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
