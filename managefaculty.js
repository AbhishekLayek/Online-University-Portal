const express = require("express");
const path = require("path");
const connection = require("./connection");
const app = express();

const port = 3009;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Fetch all students
app.get("/", (req, res) => {
  connection.query("SELECT * FROM project.faculty", (error, results) => {
    if (error) {
      console.error("Error executing MySQL query:", error);
      res.status(500).send("Internal Server Error");
      return;
    }
    res.render("managefaculty", { facultys: results });
  });
});

// Edit route
app.get("/edit/:facultyId", (req, res) => {
  const facultyId = req.params.facultyId;
  // Fetch the student details based on the studentId from the database
  connection.query(
    "SELECT * FROM project.faculty WHERE Faculty_Id = ?",
    [facultyId],
    (error, result) => {
      if (error) {
        console.error("Error fetching student details:", error);
        res.status(500).send("Internal Server Error");
        return;
      }
      // Render a form to edit the student details
      res.render("editFaculty", { faculty: result[0] });
    }
  );
});

// Update route
app.post("/update/:facultyId", (req, res) => {
  try {
    const facultyId = req.params.facultyId;
    const updatedFaculty = req.body;

    // Convert the date string to the 'YYYY-MM-DD' format
    const dob = new Date(updatedFaculty.Faculty_DOB);
    updatedFaculty.Faculty_DOB = dob.toISOString().split('T')[0];

    connection.query(
      "UPDATE project.faculty SET ? WHERE Faculty_Id = ?",
      [updatedFaculty, facultyId],
      (error, result) => {
        if (error) {
          console.error("Error updating student details:", error);
          res.status(500).send("Internal Server Error: " + error.message);
          return;
        }
        // Redirect to the home page or display a success message
        res.redirect("/");
      }
    );
  } catch (error) {
    console.error("Error in /update route:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Delete route
app.get("/delete/:facultyId", (req, res) => {
  const facultyId = req.params.facultyId;

  connection.query(
    "DELETE FROM project.faculty_login WHERE Faculty_Id = ?",
    [facultyId],
    (error, result) => {
      if (error) {
        console.error("Error deleting faculty login:", error);
        res.status(500).send("Internal Server Error");
        return;
      }
      // Delete the faculty record from the database based on facultyId
      connection.query(
        "DELETE FROM project.faculty WHERE Faculty_Id = ?",
        [facultyId],
        (error, result) => {
          if (error) {
            console.error("Error deleting faculty:", error);
            res.status(500).send("Internal Server Error");
            return;
          }
          // Redirect to the home page or display a success message
          res.redirect("/");
        }
      );
    }
  );
});
// Create route - render the form
app.get("/create", (req, res) => {
  res.render("createFaculty");
});

// Create route - render the form
app.get("/create", (req, res) => {
  res.render("createFaculty");
});

// Create route - handle form submission
app.post("/create", (req, res) => {
  try {
    const newFaculty = req.body;

    // Convert the date string to the 'YYYY-MM-DD' format
    const dob = new Date(newFaculty.Faculty_DOB);
    newFaculty.Faculty_DOB = dob.toISOString().split('T')[0];

    connection.query(
      "INSERT INTO project.faculty (College_Id, Department_Id, Faculty_Name, Joining_Year,Faculty_DOB, Address, State, City, Pin, Contact_No, E_Mail) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        newFaculty.College_Id,
        newFaculty.Department_Id,
        newFaculty.Faculty_Name,
        newFaculty.Joining_Year,
        newFaculty.Faculty_DOB,
        newFaculty.Address,
        newFaculty.State,
        newFaculty.City,
        newFaculty.Pin,
        newFaculty.Contact_No,
        newFaculty.E_Mail,
      ],
      (error, result) => {
        if (error) {
          console.error("Error creating new student:", error);
          res.status(500).send("Internal Server Error: " + error.message);
          return;
        }
        // Redirect to the home page or display a success message
        res.redirect("/");
      }
    );
  } catch (error) {
    console.error("Error in /create route:", error);
    res.status(500).send("Internal Server Error");
  }
});
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
