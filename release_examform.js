const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const connection = require("./connection");

const app = express();
const encoder = bodyParser.urlencoded({ extended: true });

// Serving static assets
app.use("/assets", express.static("assets"));

// Serving the HTML file
app.get("/", function(req, res) {
  res.sendFile(__dirname + "/release_examform.html");
});

// Handling form submission
app.post("/submit_examform", encoder, function(req, res) {
  console.log("Received form submission");
  const session = req.body.session;
  const semester = req.body.semester;
  const startingTime = req.body.startingTime;
  const endingTime = req.body.endingTime;

  // Check if all required fields are provided
  if (!session || !semester || !startingTime || !endingTime) {
    console.log("All fields are required.");
    return res.status(400).send("All fields are required.");
  }

  // Perform database operation to store the enrollment data
  const sql = 'INSERT INTO `examform_timestamp` (Session, Semester, Starting_Time, Ending_Time) VALUES (?, ?, ?, ?)';
  connection.query(sql, [session, semester, startingTime, endingTime], function(err, result) {
    if (err) {
      console.error("Error storing examform data:", err.stack);
      return res.status(500).send("Error storing examform data");
    }
    console.log("Examform data stored successfully:", result);
    res.status(200).send("Examform data stored successfully");
  });
});

// Error handling middleware
app.use(function(err, req, res, next) {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start the server
const port = 2044;
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});