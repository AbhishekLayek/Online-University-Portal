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
  connection.query('SELECT * FROM internalmarks_timestamp', function(err, rows) {
    if (err) {
      console.error("Error fetching Internal Marks Input data:", err.stack);
      return res.status(500).send("Error fetching Internal Marks Input");
    }
    res.render('internalmarks_timestamp.ejs', { internalmarksinputData: rows });
  });
});

// Handling edit enrollment request
app.get("/edit_internalmarksinput/:session/:semester", function(req, res) {
  const session = req.params.session;
  const semester = req.params.semester;
  connection.query('SELECT * FROM internalmarks_timestamp WHERE Session = ? AND Semester = ?', [session, semester], function(err, rows) {
    if (err) {
      console.error("Error fetching internal marks input data for edit:", err.stack);
      return res.status(500).send("Error fetching internal marks input data for edit");
    }
    res.render('edit_internalmarks_timestamp.ejs', { entry: rows[0] });
  });
});

// Handling form submission for editing enrollment
app.post("/edit_internalmarksinput/:session/:semester", encoder, function(req, res) {
  const session = req.params.session;
  const semester = req.params.semester;
  const startingTime = req.body.startingTime;
  const endingTime = req.body.endingTime;

  connection.query('UPDATE internalmarks_timestamp SET Starting_Time = ?, Ending_Time = ? WHERE Session = ? AND Semester = ?', [startingTime, endingTime, session, semester], function(err, result) {
    if (err) {
      console.error("Error updating internal marks input  data:", err.stack);
      return res.status(500).send("Error updating internal marks input data");
    }
    console.log("Internal Marks Input Data Updated Successfully:", result);
    res.redirect('/');
  });
});

// Start the server
const port = 2005;
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

