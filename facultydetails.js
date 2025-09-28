const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser = require("cookie-parser"); // Import cookie-parser
const app = express();
const port = 3007;

app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Use cookie-parser middleware

// Express setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use((req, res, next) => {
    const facultyId = req.cookies.facultyId;
    if (facultyId) {
        // Pass facultyId to the request object for further use
        req.facultyId = facultyId;
        next();
    } else {
        res.status(401).send('Unauthorized');
    }
});
app.get("/", (req, res) => {
    const facultyId = req.facultyId;
    connection.query(
      "SELECT * FROM project.faculty WHERE faculty.Faculty_Id=?",
      [facultyId],
      (error, results) => {
        if (error) {
          console.error("Error executing MySQL query:", error);
          res.status(500).send("Internal Server Error");
          return;
        }
        res.render("facultydetails", { facultys: results });
      }
    );
  });
  
  app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
  });
  