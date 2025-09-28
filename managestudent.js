const express = require("express");
const path = require("path");
const connection = require("./connection");
const app = express();

const port = 3010;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Fetch all students
app.get("/", (req, res) => {
  connection.query("SELECT * FROM project.student", (error, results) => {
    if (error) {
      console.error("Error executing MySQL query:", error);
      res.status(500).send("Internal Server Error");
      return;
    }
    res.render("managestudent", { students: results });
  });
});

// Edit route
app.get("/edit/:studentId", (req, res) => {
  const studentId = req.params.studentId;
  // Fetch the student details based on the studentId from the database
  connection.query(
    "SELECT * FROM project.student WHERE Student_Id = ?",
    [studentId],
    (error, result) => {
      if (error) {
        console.error("Error fetching student details:", error);
        res.status(500).send("Internal Server Error");
        return;
      }
      // Render a form to edit the student details
      res.render("editStudent", { student: result[0] });
    }
  );
});

// Update route
app.post("/update/:studentId", (req, res) => {
  try {
    const studentId = req.params.studentId;
    const updatedStudent = req.body;

    // Convert the date string to the 'YYYY-MM-DD' format
    const dob = new Date(updatedStudent.Student_DOB);
    updatedStudent.Student_DOB = dob.toISOString().split('T')[0];

    connection.query(
      "UPDATE project.student SET ? WHERE Student_Id = ?",
      [updatedStudent, studentId],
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
app.get("/delete/:studentId", (req, res) => {
  const studentId = req.params.studentId;
  // Delete the student record from the database based on studentId
  connection.query(
    "DELETE FROM project.student_login WHERE Student_Id = ?",
    [studentId],
    (error, result) => {
      if (error) {
        console.error("Error deleting student login:", error);
        res.status(500).send("Internal Server Error");
        return;
      }
      // Delete the corresponding record from student_login table
      connection.query(
        "DELETE FROM project.student WHERE Student_Id = ?",
        [studentId],
        (loginError, loginResult) => {
          if (loginError) {
            console.error("Error deleting student:", loginError);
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
  res.render("createStudent");
});

// Create route - handle form submission
app.post("/create", (req, res) => {
  try {
    const newStudent = req.body;

    // Convert the date string to the 'YYYY-MM-DD' format
    const dob = new Date(newStudent.Student_DOB);
    newStudent.Student_DOB = dob.toISOString().split('T')[0];

    connection.query(
      "INSERT INTO project.student (College_Id, Department_Id, Student_Name, Admission_Year, Passing_Year, Session, Student_DOB, Address, State, City, Pin, Contact_No, E_Mail) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        newStudent.College_Id,
        newStudent.Department_Id,
        newStudent.Student_Name,
        newStudent.Admission_Year,
        newStudent.Passing_Year,
        newStudent.Session,
        newStudent.Student_DOB,
        newStudent.Address,
        newStudent.State,
        newStudent.City,
        newStudent.Pin,
        newStudent.Contact_No,
        newStudent.E_Mail,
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
