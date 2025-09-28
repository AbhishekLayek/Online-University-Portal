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
  connection.query('SELECT * FROM finalmarks_timestamp', function(err, rows) {
    if (err) {
      console.error("Error fetching Final Marks Input data:", err.stack);
      return res.status(500).send("Error fetching Final Marks Input");
    }
    res.render('finalmarks_timestamp.ejs', { finalmarksinputData: rows });
  });
});

// Handling edit enrollment request
app.get("/edit_finalmarksinput/:session/:semester", function(req, res) {
  const session = req.params.session;
  const semester = req.params.semester;
  connection.query('SELECT * FROM finalmarks_timestamp WHERE Session = ? AND Semester = ?', [session, semester], function(err, rows) {
    if (err) {
      console.error("Error fetching final marks input data for edit:", err.stack);
      return res.status(500).send("Error fetching final marks input data for edit");
    }
    res.render('edit_finalmarks_timestamp.ejs', { entry: rows[0] });
  });
});

// Handling form submission for editing enrollment
app.post("/edit_finalmarksinput/:session/:semester", encoder, function(req, res) {
  const session = req.params.session;
  const semester = req.params.semester;
  const startingTime = req.body.startingTime;
  const endingTime = req.body.endingTime;

  connection.query('UPDATE finalmarks_timestamp SET Starting_Time = ?, Ending_Time = ? WHERE Session = ? AND Semester = ?', [startingTime, endingTime, session, semester], function(err, result) {
    if (err) {
      console.error("Error updating final marks input  data:", err.stack);
      return res.status(500).send("Error updating final marks input data");
    }
    console.log("Final Marks Input Data Updated Successfully:", result);
    res.redirect('/');
  });
});

// Start the server
const port = 2006;
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
