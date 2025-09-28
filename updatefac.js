const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser = require("cookie-parser");
const app = express();
const port = 6930;

app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use((req, res, next) => {
  const facultyId = req.cookies.facultyId;
  if (facultyId) {
    req.facultyId = facultyId;
    next();
  } else {
    res.status(401).send("Unauthorized");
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
      res.render("updatefac", { updateMessage: "", facultys: results }); // Define updateMessage here
    }
  );
});

// Route to update basic details
app.post("/updatebasicdetails", async (req, res) => {
  try {
    const { contactNo, email } = req.body;
    const facultyId = req.facultyId;

    connection.query(
      "UPDATE faculty SET Contact_No = ?, E_Mail = ? WHERE Faculty_Id = ?",
      [contactNo, email, facultyId],
      (error, results) => {
        if (error) {
          console.error("Error updating basic details:", error);
          res.render("updatefac", {
            updateMessage: "Update not successful",
            facultys: results,
          }); // Define updateMessage here
          return;
        }

        res.render("updatefac", {
          updateMessage: "Update successful",
          facultys: results,
        });
      }
    );
  } catch (error) {
    console.error("Error updating basic details:", error);
    res.render("updatefac", {
      updateMessage: "Update not successful",
      facultys: [],
    });
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
