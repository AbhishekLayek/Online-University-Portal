const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const connection = require("./connection");

const app = express();
const encoder = bodyParser.urlencoded({ extended: true });

// Serving static assets
app.use("/assets", express.static("assets"));

// Serving the enrollment timestamp page
app.get("/", function(req, res) {
  connection.query('SELECT * FROM enrollment_timestamp', function(err, rows) {
    if (err) {
      console.error("Error fetching enrollment data:", err.stack);
      return res.status(500).send("Error fetching enrollment data");
    }
    res.render('enrollment_timestamp.ejs', { enrollmentData: rows });
  });
});

// Handling edit enrollment request
app.get("/edit_enrollment/:session/:semester", function(req, res) {
  const session = req.params.session;
  const semester = req.params.semester;
  connection.query('SELECT * FROM enrollment_timestamp WHERE Session = ? AND Semester = ?', [session, semester], function(err, rows) {
    if (err) {
      console.error("Error fetching enrollment data for edit:", err.stack);
      return res.status(500).send("Error fetching enrollment data for edit");
    }
    res.render('edit_enrollment_timestamp.ejs', { entry: rows[0] });
  });
});

// Handling form submission for editing enrollment
app.post("/edit_enrollment/:session/:semester", encoder, function(req, res) {
  const session = req.params.session;
  const semester = req.params.semester;
  const startingTime = req.body.startingTime;
  const endingTime = req.body.endingTime;

  connection.query('UPDATE enrollment_timestamp SET Starting_Time = ?, Ending_Time = ? WHERE Session = ? AND Semester = ?', [startingTime, endingTime, session, semester], function(err, result) {
    if (err) {
      console.error("Error updating enrollment data:", err.stack);
      return res.status(500).send("Error updating enrollment data");
    }
    console.log("Enrollment data updated successfully:", result);
    res.redirect('/');
  });
});

// Start the server
const port = 2087;
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

