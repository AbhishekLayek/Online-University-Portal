const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser1 = require("cookie-parser");
const app = express();
const port = 6900;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser1());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware to check if the user is logged in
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
      res.render("update", { students: results, updateMessage: null });
    }
  );
});

// Route to update basic details
app.post('/updatebasicdetails', async (req, res) => {
  try {
    const { contactNo, email } = req.body;
    const studentId = req.studentId;

    connection.query('UPDATE student SET Contact_No = ?, E_Mail = ? WHERE Student_Id = ?', [contactNo, email, studentId], (error, results) => {
      if (error) {
        console.error('Error updating basic details:', error);
        res.status(500).render('update', { updateMessage: 'Update not successful', students: [] });
        return;
      }

      res.render('update', { updateMessage: 'Update successful', students: results });
    });
  } catch (error) {
    console.error('Error updating basic details:', error);
    res.status(500).render('update', { updateMessage: 'Update not successful', students: [] });
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
